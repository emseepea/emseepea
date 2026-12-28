import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { assertResourceHelperCollisions, resourceHelperOperation } from "./resources.mjs";
import { scriptedElicitations } from "./elicitation.mjs";

export function mcpClientVersion(client) {
  if (client?.name !== "@modelcontextprotocol/client" || typeof client.version !== "string" || !client.version.trim()) {
    throw new Error("Invalid MCP client provenance");
  }
  return client.version;
}

const claudeModel = "claude-sonnet-4-6";
const mcpServerName = "emseepea_eval";
const codexEmptyDiscoveryTools = new Map([
  ["list_mcp_resources", "resources"],
  ["list_mcp_resource_templates", "resourceTemplates"],
]);
const hash = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const providerErrorMessages = new Map([
  ["error_during_execution", "Model command failed during execution"],
  ["error_max_budget_usd", "Model command exceeded its budget"],
  ["error_max_turns", "Model command exceeded its turn limit"],
]);
const authenticationFailure = /not logged in|failed to authenticate|oauth session expired/i;
const providerFailureCategories = new Set([
  "authentication",
  "billing",
  "configuration",
  "host-storage",
  "permission-or-sandbox",
  "provider",
  "rate-limit",
  "transport",
  "unknown",
]);
const claudeAssistantFailureCategories = new Map([
  ["authentication_failed", "authentication"],
  ["oauth_org_not_allowed", "authentication"],
  ["account_on_hold", "provider"],
  ["billing_error", "billing"],
  ["rate_limit", "rate-limit"],
  ["overloaded", "provider"],
  ["invalid_request", "configuration"],
  ["model_not_found", "provider"],
  ["server_error", "provider"],
]);
const stderrLimit = 32 * 1024;
const forbiddenItemLimit = 64;
const hasAuthenticationFailure = (events) => events.some((event) => (
  (Array.isArray(event.message?.content)
    && event.message.content.some(({ type, text }) => type === "text" && /not logged in/i.test(text ?? "")))
  || (event.type === "result" && event.is_error === true
    && typeof event.result === "string" && authenticationFailure.test(event.result))
));

export async function modelVersion(provider = "claude-local") {
  const codex = provider.startsWith("codex-");
  const command = codex
    ? process.env.EMSEEPEA_CODEX_COMMAND ?? process.env.EMSEEPEA_MODEL_COMMAND ?? "codex"
    : process.env.EMSEEPEA_MODEL_COMMAND ?? "claude";
  const result = await runProcess(command, ["--version"], { env: modelEnvironment({}) });
  const version = result.stdout.trim().match(/(?:codex-cli\s+)?(\d+\.\d+\.\d+)\b/)?.[1];
  if (result.code !== 0 || !version) throw new Error(`Could not verify ${codex ? "Codex" : "Claude"} CLI version`);
  return version;
}

export function providerModel(provider) {
  if (!provider.startsWith("codex-")) return claudeModel;
  const selected = process.env.EMSEEPEA_CODEX_MODEL?.trim();
  if (!selected) throw new Error("Codex model is not configured");
  return selected;
}

export function providerSettings(provider) {
  return provider.startsWith("codex-")
    ? {
        approvalPolicy: "never",
        appInstructions: false,
        apps: false,
        loginShell: false,
        multiAgent: false,
        plugins: false,
        remotePlugin: false,
        sandbox: "read-only",
        shell: "forbidden",
        shellEnvironment: "empty",
        toolSuggest: false,
        userConfig: "ignored",
        webSearch: false,
      }
    : { effort: "low", maxTurns: null, judgeMaxTurns: 4, permissionMode: "dontAsk", userSettings: false };
}

export function parseClaudeEvents(stdout, processExitCode = 0, failureCategory) {
  let events;
  try {
    events = stdout.split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
  } catch {
    throw new Error("Model command returned invalid event data");
  }
  const result = events.findLast(({ type }) => type === "result");
  const answer = result?.result;
  const toolUses = events.flatMap(({ message }) => (
    Array.isArray(message?.content) ? message.content.filter(({ type }) => type === "tool_use") : []
  ));
  if (hasAuthenticationFailure(events)) {
    throw providerEvidenceError("Model command is not signed in", "authentication");
  }
  if (processExitCode !== 0) {
    throw providerProcessError(processExitCode, claudeFailureCategory(events, result, failureCategory));
  }
  if (!result) throw new Error("Model command omitted its result event");
  if (result.is_error) {
    throw claudeResultError(events, result);
  }
  if (typeof answer !== "string") throw new Error("Model command returned a non-text answer");
  if (toolUses.length > 0) {
    throw Object.assign(new Error("Model command used a forbidden tool"), {
      providerToolCount: toolUses.length,
      providerTurnCount: result.num_turns,
      toolSearchToolCount: toolUses.filter(({ name }) => name === "ToolSearch").length,
      unknownToolCount: toolUses.filter(({ name }) => name !== "ToolSearch").length,
    });
  }
  const expectedTurns = toolUses.length + 1;
  if (!Number.isInteger(result.num_turns)) throw new Error("Model command returned an invalid turn count");
  if (result.num_turns !== expectedTurns) throw new Error("Model command used an unexpected number of turns");
  if ((result.permission_denials?.length ?? 0) > 0) throw new Error("Model command attempted a forbidden action");
  const usage = result.modelUsage?.[claudeModel];
  if (usage?.canonicalModel !== claudeModel || usage.provider !== "firstParty") {
    throw new Error("Model command did not use the required model");
  }
  return {
    answer,
    models: Object.keys(result.modelUsage),
    turnCount: result.num_turns - toolUses.length,
    providerTurnCount: result.num_turns,
    providerToolCount: toolUses.length,
  };
}

export function parseNativeClaudeEvents(stdout, advertisedTools, requireInit = false) {
  const events = typeof stdout === "string"
    ? stdout.split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line))
    : stdout;
  const result = events.findLast(({ type }) => type === "result");
  const init = events.find(({ type, subtype }) => type === "system" && subtype === "init");
  const toolUses = events.flatMap(({ message }) => (
    Array.isArray(message?.content) ? message.content.filter(({ type }) => type === "tool_use") : []
  ));
  const advertised = new Map(advertisedTools.map(({ name }) => [nativeToolName(name), name]));
  if (requireInit && !init) throw new Error("Model command omitted MCP initialization evidence");
  const calls = toolUses.map(({ name, input }) => {
    const publicName = advertised.get(name);
    if (!publicName || !input || typeof input !== "object" || Array.isArray(input)) {
      throw new Error("Model command used a forbidden tool");
    }
    return { name: publicName, arguments: input };
  });
  if (init) {
    const available = [...(init.tools ?? [])].sort();
    const expected = [...advertised.keys()].sort();
    const expectedServer = advertised.size > 0
      ? init.mcp_servers?.length === 1
        && init.mcp_servers[0]?.name === mcpServerName
        && init.mcp_servers[0]?.status === "connected"
      : init.mcp_servers?.length === 0;
    if (JSON.stringify(available) !== JSON.stringify(expected)
      || !expectedServer) {
      throw new Error("Model command did not expose exactly the target MCP tools");
    }
  }
  const toolResults = new Map(events.flatMap(({ message }) => (
    message?.role === "user" && Array.isArray(message.content)
      ? message.content.filter(({ type }) => type === "tool_result")
      : []
  )).map((item) => [item.tool_use_id, item]));
  const pathEvidence = toolUses.map((use, index) => {
    const response = toolResults.get(use.id);
    if (!response) throw new Error("Model command omitted an MCP tool result");
    const call = calls[index];
    return {
      method: "tools/call",
      target: call.name,
      requestSha256: hash({ method: "tools/call", name: call.name, arguments: call.arguments }),
      responseSha256: hash(response.content),
    };
  });
  if (hasAuthenticationFailure(events)) {
    throw providerEvidenceError("Model command is not signed in", "authentication");
  }
  if (!result) throw new Error("Model command omitted its result event");
  if (result.is_error) {
    throw claudeResultError(events, result);
  }
  if (typeof result.result !== "string") throw new Error("Model command returned a non-text answer");
  if ((result.permission_denials?.length ?? 0) > 0) {
    throw new Error("Model command attempted a forbidden action");
  }
  if (!Number.isInteger(result.num_turns) || result.num_turns < 1) {
    throw new Error("Model command returned an invalid turn count");
  }
  const usage = result.modelUsage?.[claudeModel];
  if (usage?.canonicalModel !== claudeModel || usage.provider !== "firstParty") {
    throw new Error("Model command did not use the required model");
  }
  return {
    answer: result.result,
    assistantMessages: events.flatMap(({ type, message }) => {
      if (type !== "assistant" || !Array.isArray(message?.content)
        || (message.role !== undefined && message.role !== "assistant")) return [];
      const text = message.content.filter((block) => block.type === "text" && typeof block.text === "string");
      return text.length ? [text.map((block) => block.text).join("")] : [];
    }),
    calls,
    toolResults: toolUses.map(({ id }) => {
      const toolResult = toolResults.get(id);
      return { content: toolResult.content, isError: toolResult.is_error === true };
    }),
    pathEvidence,
    models: Object.keys(result.modelUsage),
    turnCount: 1,
    providerTurnCount: result.num_turns,
    providerToolCount: toolUses.length,
  };
}

export function parseJudgeVerdict(output) {
  const verdict = JSON.parse(output);
  const keys = verdict && typeof verdict === "object" && !Array.isArray(verdict)
    ? Object.keys(verdict).sort()
    : [];
  if (
    keys.join(",") !== "pass,reason,score"
    || !((verdict.pass === true && verdict.score === 1) || (verdict.pass === false && verdict.score === 0))
    || typeof verdict.reason !== "string"
    || verdict.reason.trim() === ""
  ) throw new Error("Judge returned an invalid verdict");
  return verdict;
}

export function modelInvocation(provider, prompt, directory) {
  if (provider.startsWith("codex-")) return codexInvocation(provider, prompt, directory);
  const token = provider === "claude-ci" ? process.env.CLAUDE_CODE_OAUTH_TOKEN?.trim() : undefined;
  if (provider === "claude-ci" && !token) throw new Error("Claude subscription authentication is unavailable");
  const localHome = provider === "claude-local" ? process.env.HOME : undefined;
  if (provider === "claude-local" && !localHome?.startsWith("/")) {
    throw new Error("Local model evaluation requires an absolute HOME");
  }
  return {
    command: process.env.EMSEEPEA_MODEL_COMMAND ?? "claude",
    args: [
      "--print", prompt,
      "--model", claudeModel,
      "--effort", "low",
      "--max-turns", "4",
      "--safe-mode",
      "--strict-mcp-config",
      "--disable-slash-commands",
      "--no-session-persistence",
      "--permission-mode", "dontAsk",
      "--setting-sources", "",
      "--tools", "",
      "--no-chrome",
      "--prompt-suggestions", "false",
      "--output-format", "stream-json",
      "--verbose",
    ],
    cwd: directory,
    env: modelEnvironment(provider === "claude-ci"
      ? { CLAUDE_CONFIG_DIR: join(directory, "claude-config"), HOME: directory, CLAUDE_CODE_OAUTH_TOKEN: token }
      : { HOME: localHome }),
  };
}

export function conversationInvocation(provider, directory, url, tools, authToken, context, resourceCatalogue) {
  if (provider.startsWith("codex-")) {
    return codexInvocation(provider, undefined, directory, { url, tools, authToken, context, resourceCatalogue });
  }
  const nativeTools = tools.map(({ name }) => nativeToolName(name));
  const config = nativeTools.length ? {
    mcpServers: {
      [mcpServerName]: {
        type: "http",
        url,
        ...(authToken ? { headers: { Authorization: "Bearer ${EMSEEPEA_SEMANTIC_MCP_TOKEN}" } } : {}),
      },
    },
  } : undefined;
  const base = modelInvocation(provider, "", directory);
  return {
    ...base,
    args: [
      "--print",
      "--input-format", "stream-json",
      "--output-format", "stream-json",
      "--verbose",
      "--model", claudeModel,
      "--effort", "low",
      "--strict-mcp-config",
      ...(config ? ["--mcp-config", JSON.stringify(config)] : []),
      "--disable-slash-commands",
      "--no-session-persistence",
      "--permission-mode", "dontAsk",
      "--setting-sources", "",
      "--tools", nativeTools.join(","),
      ...(nativeTools.length ? ["--allowedTools", nativeTools.join(",")] : []),
      ...(context ? ["--append-system-prompt", context] : []),
      "--no-chrome",
      "--prompt-suggestions", "false",
    ],
    env: { ...base.env, ...(config && authToken ? { EMSEEPEA_SEMANTIC_MCP_TOKEN: authToken } : {}) },
  };
}

export function startModelConversation(provider, directory, url, tools, authToken, context, signal, serverSecrets = [], resourceCatalogue) {
  if (provider.startsWith("codex-")) {
    return startCodexConversation(provider, directory, url, tools, authToken, context, signal, serverSecrets, resourceCatalogue);
  }
  signal?.throwIfAborted();
  const invocation = conversationInvocation(provider, directory, url, tools, authToken, context);
  const child = spawn(invocation.command, invocation.args, {
    cwd: invocation.cwd,
    env: invocation.env,
    stdio: ["pipe", "pipe", "pipe"],
  });
  child.stderr.resume();
  let buffered = "";
  let pending;
  let initialEvents = [];
  let initialized = false;
  let closed = false;
  const controlIds = new Set();
  const fail = (message) => {
    if (!pending) return;
    clearTimeout(pending.timer);
    const { reject, script } = pending;
    pending = undefined;
    reject(Object.assign(new Error(message), { elicitations: script.evidence }));
  };
  const abort = () => { fail("Model conversation was cancelled"); child.kill("SIGKILL"); };
  signal?.addEventListener("abort", abort, { once: true });
  child.stdout.on("data", (chunk) => {
    buffered += chunk;
    if (buffered.length > 1_048_576) {
      fail("Model command output exceeded its limit");
      child.kill("SIGKILL");
      return;
    }
    let newline;
    while ((newline = buffered.indexOf("\n")) >= 0) {
      const line = buffered.slice(0, newline);
      buffered = buffered.slice(newline + 1);
      if (!line) continue;
      let event;
      try { event = JSON.parse(line); } catch {
        fail("Model command returned invalid event data");
        child.kill("SIGKILL");
        return;
      }
      if (event.type === "control_request") {
        try {
          if (!pending || typeof event.request_id !== "string" || !event.request_id
            || controlIds.has(event.request_id)) throw new Error("Unexpected native control request");
          controlIds.add(event.request_id);
          const response = pending.script.respond(event.request);
          child.stdin.write(`${JSON.stringify({ type: "control_response", response: {
            subtype: "success", request_id: event.request_id, response,
          } })}\n`);
        } catch (error) {
          fail(error.message);
          child.kill("SIGKILL");
        }
        continue;
      }
      if (!pending) {
        initialEvents.push(event);
        continue;
      }
      pending.events.push(event);
      if (event.type !== "result") continue;
      clearTimeout(pending.timer);
      const { events, resolve, reject, script } = pending;
      pending = undefined;
      try {
        script.finish();
        const turn = parseNativeClaudeEvents(events, tools, !initialized);
        initialized = true;
        resolve({ ...turn, elicitations: script.evidence });
      } catch (error) { reject(Object.assign(error, { elicitations: script.evidence })); }
    }
  });
  child.once("error", () => fail("Model conversation could not start"));
  child.once("close", (code) => {
    closed = true;
    if (pending) fail(`Model conversation exited ${String(code)}`);
  });
  return Object.freeze({
    send(prompt, options) {
      if (closed || child.stdin.destroyed) throw new Error("Model conversation is closed");
      if (pending) throw new Error("Model conversation already has a pending turn");
      const script = scriptedElicitations(options, [authToken, invocation.env.CLAUDE_CODE_OAUTH_TOKEN, ...serverSecrets]);
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          fail("Model command timed out");
          child.kill("SIGKILL");
        }, 180_000);
        timer.unref();
        pending = { events: initialEvents, reject, resolve, timer, script };
        initialEvents = [];
        child.stdin.write(`${JSON.stringify({
          type: "user",
          message: { role: "user", content: [{ type: "text", text: prompt }] },
        })}\n`);
      });
    },
    async close() {
      signal?.removeEventListener("abort", abort);
      if (closed) return;
      const exited = new Promise((resolve) => child.once("close", resolve));
      child.stdin.end();
      const timer = setTimeout(() => child.kill("SIGKILL"), 3_000);
      timer.unref();
      await exited;
      clearTimeout(timer);
    },
  });
}

export async function runModel(provider, prompt, directory, signal) {
  signal?.throwIfAborted();
  const invocation = modelInvocation(provider, prompt, directory);
  const execution = await runProcess(invocation.command, invocation.args, {
    cwd: invocation.cwd,
    env: invocation.env,
    signal,
    killSignal: "SIGKILL",
  });
  if (execution.timedOut) throw new Error("Model command timed out");
  if (execution.outputLimitExceeded) throw new Error("Model command output exceeded its limit");
  if (execution.errorCode === "ABORT_ERR") throw new Error("Model command was cancelled");
  if (execution.errorCode) throw new Error("Model command could not start");
  if (execution.code !== 0 && !execution.stdout) {
    throw providerProcessError(execution.code, execution.providerFailureCategory);
  }
  return provider.startsWith("codex-")
    ? parseCodexEvents(execution.stdout, [], undefined, execution.code,
      providerModel(provider), invocation.providerSecrets, execution.providerFailureCategory)
    : parseClaudeEvents(execution.stdout, execution.code, execution.providerFailureCategory);
}

// Code Mode emits an exec envelope even for local computation. Its tool effects
// are separate native events, which must still pass the usual MCP checks.
function codexExecEnvelopes(events, advertised) {
  const envelopes = new Set();
  if (!events.some(({ item }) => item?.type === "tool_call")) return envelopes;

  const seen = new Set();
  const pending = new Map();
  let inTurn = false;
  for (const { type, item } of events) {
    if (type === "turn.started") inTurn = true;
    if (type === "turn.completed") inTurn = false;
    if (type !== "item.started" && type !== "item.completed") continue;
    if (item?.type === "agent_message" || item?.type === "reasoning") continue;
    const isExec = advertised.size > 0 && item?.type === "tool_call" && item.tool === "exec"
      && Object.keys(item).length === 3;
    if (!inTurn || (!isExec && item?.type !== "mcp_tool_call")
      || typeof item.id !== "string" || !item.id.trim()) throw forbiddenItemError([item]);
    if (type === "item.started") {
      if (seen.has(item.id)) throw forbiddenItemError([item]);
      seen.add(item.id);
      pending.set(item.id, item);
      continue;
    }
    const start = pending.get(item.id);
    if (!start || start.type !== item.type || start.tool !== item.tool || start.server !== item.server) {
      throw forbiddenItemError([item]);
    }
    pending.delete(item.id);
    if (isExec) envelopes.add(item);
  }
  if (pending.size) throw forbiddenItemError([...pending.values()]);
  return envelopes;
}

export function parseCodexEvents(stdout, advertisedTools, expectedThreadId, processExitCode = 0,
  selectedModel = "test-model", secrets = [], providerFailureCategory, resourceCatalogue) {
  let events;
  try {
    events = typeof stdout === "string"
      ? stdout.split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line))
      : stdout;
  } catch {
    throw new Error("Model command returned invalid event data");
  }
  if (!Array.isArray(events)) throw new Error("Model command returned invalid event data");
  const serialized = JSON.stringify(events);
  if (secrets.some((secret) => typeof secret === "string" && secret.length > 0 && serialized.includes(secret))) {
    throw new Error("Model command exposed a configured secret");
  }
  const authentication = /(?:not logged in|authentication|unauthorized|invalid api key|oauth)/i;
  const errorText = events.flatMap((event) => [event.message, event.error?.message, event.item?.message])
    .filter((value) => typeof value === "string").join("\n");
  if (authentication.test(errorText)) {
    throw providerEvidenceError("Model command is not signed in", "authentication");
  }
  if (processExitCode !== 0) throw providerProcessError(processExitCode, providerFailureCategory);
  if (events.some(({ type }) => type === "turn.failed" || type === "error")) {
    throw new Error("Model command reported an error");
  }
  const started = events.filter(({ type }) => type === "thread.started");
  const threadId = started[0]?.thread_id;
  if (started.length !== 1 || typeof threadId !== "string" || !threadId) {
    throw new Error("Model command omitted its session event");
  }
  if (expectedThreadId && threadId !== expectedThreadId) {
    throw new Error("Model command did not resume the required session");
  }
  if (events.filter(({ type }) => type === "turn.started").length !== 1
    || events.filter(({ type }) => type === "turn.completed").length !== 1) {
    throw new Error("Model command returned an incomplete turn");
  }
  if (resourceCatalogue) assertResourceHelperCollisions(advertisedTools);
  const advertised = new Set(advertisedTools.map(({ name }) => name));
  const completed = events.filter(({ type }) => type === "item.completed").map(({ item }) => item);
  const envelopes = codexExecEnvelopes(events, advertised);
  const forbidden = completed.filter((item) => !envelopes.has(item)
    && !["agent_message", "reasoning", "mcp_tool_call"].includes(item?.type));
  if (forbidden.length) throw forbiddenItemError(forbidden);
  const toolItems = completed.filter(({ type }) => type === "mcp_tool_call");
  const terminalAnswerIndex = completed.findLastIndex(({ type }) => type === "agent_message");
  const codexApplicationError = (item) => item.status === "failed"
    && item.server === mcpServerName && advertised.has(item.tool)
    && item.arguments && typeof item.arguments === "object" && !Array.isArray(item.arguments)
    && item.result && typeof item.result === "object" && !Array.isArray(item.result)
    && Object.keys(item.result).sort().join(",") === "content,structured_content"
    && item.result.structured_content === null
    && Array.isArray(item.result.content) && item.result.content.length > 0
    && item.result.content.every((block) => block && block.type === "text"
      && typeof block.text === "string" && block.text.length > 0)
    && completed.indexOf(item) < terminalAnswerIndex;
  if (toolItems.some((item) => item.status === "failed" && !codexApplicationError(item))) {
    throw new Error("Model command reported a failed MCP tool call");
  }
  const resourceItems = resourceCatalogue ? toolItems.flatMap((item) => {
    const operation = resourceHelperOperation(item, resourceCatalogue);
    return operation ? [{ item, operation }] : [];
  }) : [];
  const resourceItemSet = new Set(resourceItems.map(({ item }) => item));
  const discoveryItems = toolItems.filter((item) => !resourceItemSet.has(item)).filter(({ server, tool }) =>
    server === "codex" && codexEmptyDiscoveryTools.has(tool));
  if (discoveryItems.some((item) => !emptyCodexDiscovery(item))) {
    throw forbiddenItemError(discoveryItems.filter((item) => !emptyCodexDiscovery(item)));
  }
  const applicationToolItems = toolItems.filter((item) => !discoveryItems.includes(item) && !resourceItemSet.has(item));
  const calls = applicationToolItems.map((item) => {
    if (item.server !== mcpServerName || !advertised.has(item.tool)
      || !item.arguments || typeof item.arguments !== "object" || Array.isArray(item.arguments)) {
      throw forbiddenItemError([item]);
    }
    const applicationError = codexApplicationError(item)
      || item.result?.isError === true || item.result?.is_error === true;
    if (!item.result || typeof item.result !== "object"
      || (item.status !== "completed" && !(item.status === "failed" && applicationError))) {
      throw new Error("Model command reported a failed MCP tool call");
    }
    return { name: item.tool, arguments: item.arguments };
  });
  const messages = completed.filter(({ type }) => type === "agent_message");
  const answer = messages.at(-1)?.text;
  if (typeof answer !== "string") throw new Error("Model command returned no answer");
  const toolResults = applicationToolItems.map((item) => ({
    content: item.result.content ?? item.result,
    isError: item.result.isError === true || item.result.is_error === true
      || codexApplicationError(item),
  }));
  return {
    answer,
    calls,
    toolResults,
    resourceOperations: resourceItems.map(({ operation }) => ({ ...operation, source: "provider-native-helper" })),
    pathEvidence: toolItems.flatMap((item) => {
      const native = resourceItems.find((entry) => entry.item === item)?.operation;
      if (native) return [{ method: native.method, target: native.target, source: "provider-native-helper",
        requestSha256: hash(native.arguments), responseSha256: hash(native.result) }];
      const index = applicationToolItems.indexOf(item);
      if (index < 0) return [];
      const call = calls[index];
      return [{ method: "tools/call", target: call.name,
        requestSha256: hash({ method: "tools/call", name: call.name, arguments: call.arguments }),
        responseSha256: hash(toolResults[index].content) }];
    }),
    models: [selectedModel],
    modelEvidence: "configured",
    turnCount: 1,
    providerTurnCount: calls.length + resourceItems.length + 1,
    providerToolCount: calls.length,
    providerResourceOperationCount: resourceItems.length,
    threadId,
  };
}

function emptyCodexDiscovery(item) {
  if (item.status !== "completed" || !item.arguments || typeof item.arguments !== "object"
    || Array.isArray(item.arguments) || Object.keys(item.arguments).length !== 0
    || !item.result || typeof item.result !== "object" || Array.isArray(item.result)
    || item.result.structured_content !== null || Object.keys(item.result).length !== 2
    || !Array.isArray(item.result.content) || item.result.content.length !== 1) return false;
  const [content] = item.result.content;
  if (!content || content.type !== "text" || typeof content.text !== "string"
    || Object.keys(content).length !== 2) return false;
  try {
    const parsed = JSON.parse(content.text);
    const key = codexEmptyDiscoveryTools.get(item.tool);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      && Object.keys(parsed).length === 1 && Array.isArray(parsed[key]) && parsed[key].length === 0;
  } catch {
    return false;
  }
}

function startCodexConversation(provider, directory, url, tools, authToken, context, signal, serverSecrets, resourceCatalogue) {
  let threadId;
  let closed = false;
  return Object.freeze({
    async send(prompt, options) {
      if (closed) throw new Error("Model conversation is closed");
      if (options?.elicitations?.length) throw new Error("Codex provider does not support scripted elicitation");
      const invocation = conversationInvocation(provider, directory, url, tools, authToken, context, resourceCatalogue);
      const args = threadId
        ? ["exec", "resume", threadId,
          ...withoutOption(withoutOption(invocation.args.slice(1), "--cd"), "--sandbox")]
        : invocation.args;
      args.push(prompt);
      const execution = await runProcess(invocation.command, args, {
        cwd: invocation.cwd, env: invocation.env, signal, killSignal: "SIGKILL",
      });
      if (execution.timedOut) throw new Error("Model command timed out");
      if (execution.outputLimitExceeded) throw new Error("Model command output exceeded its limit");
      if (execution.errorCode === "ABORT_ERR") throw new Error("Model command was cancelled");
      if (execution.errorCode) throw new Error("Model conversation could not start");
      const turn = parseCodexEvents(execution.stdout, tools, threadId, execution.code,
        providerModel(provider), [...invocation.providerSecrets, authToken, ...serverSecrets],
        execution.providerFailureCategory, resourceCatalogue);
      threadId = turn.threadId;
      return { ...turn, elicitations: [] };
    },
    async close() { closed = true; },
  });
}

function codexInvocation(provider, prompt, directory, conversation) {
  const model = providerModel(provider);
  const sourceHome = process.env.CODEX_HOME ?? (process.env.HOME ? join(process.env.HOME, ".codex") : undefined);
  const sourceAuth = sourceHome ? join(sourceHome, "auth.json") : undefined;
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (provider === "codex-ci" && !apiKey) throw new Error("Codex CI authentication is unavailable");
  if (provider === "codex-local" && !apiKey && (!sourceAuth || !existsSync(sourceAuth))) {
    throw new Error("Codex authentication is unavailable");
  }
  const codexHome = join(directory, "codex-home");
  mkdirSync(codexHome, { recursive: true, mode: 0o700 });
  const rules = join(codexHome, "rules");
  mkdirSync(rules, { recursive: true, mode: 0o700 });
  writeFileSync(join(rules, "default.rules"), `prefix_rule(
    pattern = [["bash", "zsh", "sh", "/bin/bash", "/bin/zsh", "/bin/sh", "/usr/bin/bash", "/usr/bin/zsh", "/usr/bin/sh"], ["-c", "-lc"]],
    decision = "forbidden",
    justification = "Only the configured MCP tools are allowed.",
)\n`, { mode: 0o600 });
  const isolatedAuth = join(codexHome, "auth.json");
  if (!apiKey && sourceAuth && !existsSync(isolatedAuth)) symlinkSync(sourceAuth, isolatedAuth);
  const authSecrets = !apiKey && sourceAuth ? credentialValues(sourceAuth) : [];
  const args = [
    "exec", "--json", "--ignore-user-config", "--skip-git-repo-check", "--sandbox", "read-only",
    "--model", model, "--cd", directory,
    "-c", 'approval_policy="never"',
    "-c", 'web_search="disabled"',
    "-c", 'shell_environment_policy.inherit="none"',
    "-c", "allow_login_shell=false",
    "-c", "apps._default.enabled=false",
    "-c", "include_apps_instructions=false",
    "-c", "features.apps=false",
    "-c", "features.multi_agent=false",
    "-c", "features.plugins=false",
    "-c", "features.remote_plugin=false",
    "-c", "features.shell_tool=false",
    "-c", "features.tool_suggest=false",
    "-c", "features.unified_exec=false",
  ];
  if (conversation?.context) args.push("-c", `developer_instructions=${JSON.stringify(conversation.context)}`);
  if (conversation && (conversation.tools.length || conversation.resourceCatalogue)) {
    args.push("-c", `mcp_servers.${mcpServerName}.url=${JSON.stringify(conversation.url)}`);
    if (conversation.tools.length) args.push("-c", `mcp_servers.${mcpServerName}.enabled_tools=${JSON.stringify(conversation.tools.map(({ name }) => name))}`);
    args.push("-c", `mcp_servers.${mcpServerName}.default_tools_approval_mode="approve"`);
    for (const { name } of conversation.tools) {
      args.push("-c", `mcp_servers.${mcpServerName}.tools.${JSON.stringify(name)}.approval_mode="approve"`);
    }
    if (conversation.authToken) {
      args.push("-c", `mcp_servers.${mcpServerName}.bearer_token_env_var="EMSEEPEA_SEMANTIC_MCP_TOKEN"`);
    }
  }
  if (prompt !== undefined) args.push(prompt);
  return {
    command: process.env.EMSEEPEA_CODEX_COMMAND ?? process.env.EMSEEPEA_MODEL_COMMAND ?? "codex",
    args,
    cwd: directory,
    providerSecrets: [apiKey, ...authSecrets].filter(Boolean),
    env: modelEnvironment({ CODEX_HOME: codexHome, ...(apiKey ? { OPENAI_API_KEY: apiKey } : {}),
      ...(conversation?.authToken ? { EMSEEPEA_SEMANTIC_MCP_TOKEN: conversation.authToken } : {}) }),
  };
}

function runProcess(command, args, options) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { stdio: ["ignore", "pipe", "pipe"], ...options });
    let stdout = "";
    let stderr = Buffer.alloc(0);
    let timedOut = false;
    let outputLimitExceeded = false;
    let settled = false;
    const timer = setTimeout(() => { timedOut = true; child.kill("SIGKILL"); }, 180_000);
    timer.unref();
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
      if (stdout.length > 1_048_576) {
        outputLimitExceeded = true;
        child.kill("SIGKILL");
      }
    });
    child.stderr.on("data", (chunk) => {
      if (stderr.length >= stderrLimit) return;
      const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      stderr = Buffer.concat([stderr, bytes.subarray(0, stderrLimit - stderr.length)]);
    });
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      const providerFailureCategory = classifyProviderFailure(stderr.toString("utf8"));
      stderr = Buffer.alloc(0);
      resolve({ ...result, providerFailureCategory });
    };
    child.once("error", (error) => {
      finish({ code: 1, errorCode: error.code, outputLimitExceeded, stdout, timedOut });
    });
    child.once("close", (code) => {
      finish({ code: code ?? 1, outputLimitExceeded, stdout, timedOut });
    });
  });
}

function classifyProviderFailure(stderr) {
  if (/no space left|disk (?:is )?full|storage (?:capacity|quota)|\benospc\b/i.test(stderr)) {
    return "host-storage";
  }
  if (/not logged in|authenticat|unauthorized|invalid api key|oauth/i.test(stderr)) {
    return "authentication";
  }
  if (/permission denied|operation not permitted|sandbox|\beacces\b|\beperm\b/i.test(stderr)) {
    return "permission-or-sandbox";
  }
  if (/configuration|config(?:uration)? error|unknown (?:feature|field|key)|invalid (?:config|value)/i.test(stderr)) {
    return "configuration";
  }
  if (/connection (?:refused|reset)|network|transport|timed? out|\btls\b|certificate|\bdns\b|\beconn/i.test(stderr)) {
    return "transport";
  }
  if (/provider (?:error|failure|unavailable)|model (?:is )?(?:unavailable|overloaded)|rate limit|service unavailable|(?:hit|reached) your limit/i.test(stderr)) {
    return "provider";
  }
  return "unknown";
}

function claudeFailureCategory(events, result, fallback) {
  const end = result ? events.lastIndexOf(result) : events.length;
  const assistantFailure = events.findLast((event, index) => (
    index < end
    && event.type === "assistant"
    && (event.parent_tool_use_id ?? null) === null
    && (event.agent_id ?? null) === null
    && claudeAssistantFailureCategories.has(event.error)
  ));
  if (assistantFailure) return claudeAssistantFailureCategories.get(assistantFailure.error);
  if (!result?.is_error) return fallback;
  const errors = Array.isArray(result.errors) ? result.errors : [];
  for (const detail of [result.result, ...errors]) {
    if (typeof detail !== "string") continue;
    const category = classifyProviderFailure(detail);
    if (category !== "unknown") return category;
  }
  return fallback;
}

function claudeResultError(events, result) {
  const message = providerErrorMessages.get(result.subtype) ?? "Model command reported an error";
  return providerEvidenceError(message, claudeFailureCategory(events, result));
}

function providerEvidenceError(message, category) {
  return Object.assign(new Error(message), {
    providerFailureCategory: providerFailureCategories.has(category) ? category : "unknown",
  });
}

function providerProcessError(code, category) {
  return providerEvidenceError(`Model command exited ${code}`, category);
}

function forbiddenItemError(items) {
  const counts = {
    commandExecution: 0,
    computerUse: 0,
    fileChange: 0,
    mcpToolCall: 0,
    other: 0,
    webSearch: 0,
  };
  for (const item of items.slice(0, forbiddenItemLimit)) {
    const key = new Map([
      ["command_execution", "commandExecution"],
      ["computer_tool", "computerUse"],
      ["file_change", "fileChange"],
      ["mcp_tool_call", "mcpToolCall"],
      ["web_search", "webSearch"],
    ]).get(item?.type) ?? "other";
    counts[key] += 1;
  }
  return Object.assign(new Error("Model command used a forbidden tool"), {
    forbiddenItemEvidence: Object.freeze({
      counts: Object.freeze(counts),
      inspectedCount: Math.min(items.length, forbiddenItemLimit),
      truncated: items.length > forbiddenItemLimit,
    }),
  });
}

function modelEnvironment(extra) {
  const transport = Object.fromEntries([
    "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "NO_PROXY",
    "http_proxy", "https_proxy", "all_proxy", "no_proxy",
    "SSL_CERT_FILE", "SSL_CERT_DIR", "NODE_EXTRA_CA_CERTS",
  ].map((name) => [name, process.env[name]]));
  return Object.fromEntries(Object.entries({
    ...transport,
    CI: "true",
    ENABLE_TOOL_SEARCH: "false",
    LANG: process.env.LANG ?? "C.UTF-8",
    LOGNAME: process.env.LOGNAME,
    NO_COLOR: "1",
    PATH: process.env.PATH,
    SHELL: process.env.SHELL,
    TMPDIR: process.env.TMPDIR,
    USER: process.env.USER,
    ...extra,
  }).filter(([, value]) => value !== undefined));
}

function nativeToolName(name) {
  return `mcp__${mcpServerName}__${name}`;
}

function withoutOption(args, name) {
  const index = args.indexOf(name);
  return index < 0 ? [...args] : [...args.slice(0, index), ...args.slice(index + 2)];
}

function credentialValues(path) {
  try {
    const values = [];
    const visit = (value, key = "") => {
      if (typeof value === "string" && /(?:token|secret|key|credential)/i.test(key)) values.push(value);
      else if (value && typeof value === "object") {
        for (const [childKey, child] of Object.entries(value)) visit(child, childKey);
      }
    };
    visit(JSON.parse(readFileSync(path, "utf8")));
    return values;
  } catch {
    return [];
  }
}
