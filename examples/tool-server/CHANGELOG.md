# @emseepea/create-tool-server

## 0.1.40

### Patch Changes

- [`25aeae2`](https://github.com/emseepea/emseepea/commit/25aeae2b966596bf3068ba4e39583f414ca5742a) Thanks [@tompahoward-agent](https://github.com/tompahoward-agent)! - New tool starters direct clients to the tools available in their session. The server no longer names a hidden tool in its startup instructions.

## 0.1.39

### Patch Changes

- [`0f43d5d`](https://github.com/emseepea/emseepea/commit/0f43d5d4e04b84b79a806d5cf84878b4b42935ee) Thanks [@tompahoward](https://github.com/tompahoward)! - Add an optional authenticated recovery endpoint that can queue committed PostgreSQL Events while the request server is idle. The Events guide explains how to configure the scheduler and interpret recovery results.

## 0.1.38

### Patch Changes

- [`ce388e0`](https://github.com/emseepea/emseepea/commit/ce388e096dce192a8feb614e7ce42a749da9b1db) Thanks [@tompahoward](https://github.com/tompahoward)! - Add `createEmseepeaFetch` for stateless MCP tools on Cloudflare Workers. Use the same explicitly registered tool on Workers and Node/Fastify. The Fetch entry point serves `/mcp` and checks the request’s host and optional port, supplied browser origin, body size, and authorization before tool execution.

## 0.1.37

### Patch Changes

- [`0139e6e`](https://github.com/emseepea/emseepea/commit/0139e6e25e08bc7059db2a245dba39c7d4fc9d95) Thanks [@tompahoward](https://github.com/tompahoward)! - Identify input rejection, execution failure, and output rejection in tool,
  resource, and prompt telemetry. Adapters can read the optional `failureReason`
  field. OpenTelemetry logs and spans use `emseepea.failure_reason`.

  Request telemetry now names the Events catalogue, subscription, and
  unsubscription methods. An optional adapter callback and OpenTelemetry logs
  report terminal delivery failures and queue errors from the internal webhook
  worker.

## 0.1.36

### Patch Changes

- [`4e76fa2`](https://github.com/emseepea/emseepea/commit/4e76fa2dae2e7abbb389765123dba538e9c0e6d4) Thanks [@tompahoward](https://github.com/tompahoward)! - Update generated projects to use the framework release that adds optional WebMCP tool exposure. Keep each initializer’s published version aligned with its generated server dependency.

## 0.1.35

### Patch Changes

- [`e96e09a`](https://github.com/emseepea/emseepea/commit/e96e09adf61e1d0daee47d2ed31daab3be819253) Thanks [@tompahoward](https://github.com/tompahoward)! - Give semantic meaning judges initialized server instructions and advertised tool metadata as evidence. This lets judges distinguish a URL supplied by the server from an invented URL. Treat the context as data, and reject known configured secrets before judgment or retention. Preserve existing answer trials, meaning assertions and failure rules. Update starter projects to use the patched testing package.

## 0.1.34

### Patch Changes

- [`8cf7d6d`](https://github.com/emseepea/emseepea/commit/8cf7d6d4218944f88ffb27f94b39f4fb860b566c) Thanks [@tompahoward](https://github.com/tompahoward)! - Name exported framework spans from bounded MCP methods and registered capability names, so operators can recognize calls directly in trace waterfalls. Preserve generic initial naming for head sampling, safe method-only and unknown-method fallbacks, error classification, application-owned parents and existing completion logs and metrics. Document trace-query migration and verify real installed SDK names without capturing unknown requested names or resource URIs.

## 0.1.32

### Patch Changes

- [`db836c6`](https://github.com/emseepea/emseepea/commit/db836c66d4a9f2ef3daeb5f36640d43ebd59ead1) Thanks [@tompahoward](https://github.com/tompahoward)! - Make genuine tool failures visible through standard OpenTelemetry ERROR span filtering, including tool errors returned with HTTP 200. Add bounded span error types while preserving routine client refusals, expected cancellation, genuine deadline failures and application-owned parent spans. Keep exception details and request payloads excluded, and leave completion events, logs, metrics and timing unchanged. Document the mapping and verify the real SDK failure/success paths.

## 0.1.31

### Patch Changes

- [`32496d2`](https://github.com/emseepea/emseepea/commit/32496d2f713ca4e2dd1b70001733402a8da26276) Thanks [@tompahoward](https://github.com/tompahoward)! - Use valid active local OpenTelemetry context by default, so applications with HTTP instrumentation get a coherent request/backend trace without an extra option or duplicate framework SERVER span. Add `useActiveSpan: false` to opt out and use HTTP-header extraction. Keep `httpInstrumentation` as a deprecated alias; an explicit `useActiveSpan` takes precedence. Preserve clean context boundaries and existing fallback behavior. Update and verify the public SDK guide with the default adapter.

## 0.1.30

### Patch Changes

- [`aaacafd`](https://github.com/emseepea/emseepea/commit/aaacafd2e9c296bab85a8a6c02c7284951f2404b) Thanks [@tompahoward](https://github.com/tompahoward)! - Add `openTelemetry({ httpInstrumentation: true })` for applications with existing HTTP instrumentation. The framework creates an INTERNAL child of a valid active local transport span, avoiding another SERVER span; defaults and HTTP-header fallback stay unchanged. Document and verify the standard SDK example with real transport instrumentation, correlated logs and application-owned shutdown.

## 0.1.29

### Patch Changes

- [`7492104`](https://github.com/emseepea/emseepea/commit/749210473633c6ee1accfffe326e2ecd9287e34a) Thanks [@tompahoward](https://github.com/tompahoward)! - Add opt-in OpenTelemetry completion logs with `openTelemetry({ logs: true })`. Each fixed INFO record carries safe request attributes and the request completion time. Correlation IDs are included when a valid local request span is available. Logs remain off by default; application-owned SDK providers and exporters control delivery and shutdown.

  Extend the standard Node SDK guide to export traces, HTTP metrics and correlated logs with one setup. Keep request payloads, credentials, baggage and opaque trace state out of completion records, and isolate synchronous signal failures from protocol work.

## 0.1.28

### Patch Changes

- [`a4565b9`](https://github.com/emseepea/emseepea/commit/a4565b9fb12523370374513e00f61f04ac758a35) Thanks [@tompahoward](https://github.com/tompahoward)! - Update Fastify to 5.12.6 to fix case-sensitive header-schema property-name validation (GHSA-389g-gv7q-r4x8). Update initializer templates to use the patched server.

## 0.1.26

### Patch Changes

- [`8ff804f`](https://github.com/emseepea/emseepea/commit/8ff804f7ec52d356454c79ed1fbffda491d7ec62) Thanks [@tompahoward](https://github.com/tompahoward)! - Make OpenTelemetry request spans cover the actual HTTP request lifetime and
  keep their context active through asynchronous tool execution. Continue valid
  incoming trace context so instrumented backend calls can appear beneath the
  request span. Preserve redacted metrics and isolate telemetry failures from
  protocol execution. The package guide now includes provider, context,
  propagation and shutdown setup.

  Use shared timestamps for request spans and duration metrics so propagation
  work is included in both measurements.

  Update generated starter projects to use the framework release containing
  request tracing.

  Update Zod to 4.6.6 to resolve the eligible security fix required by the
  repository's dependency gate.

## 0.1.25

### Patch Changes

- [#184](https://github.com/emseepea/emseepea/pull/184) [`1fc6b1d`](https://github.com/emseepea/emseepea/commit/1fc6b1d1eee5eb5db97db184cd286044e66321a6) Thanks [@tompahoward-agent](https://github.com/tompahoward-agent)! - Update generated production containers to Node.js 24.22.1 with refreshed, digest-pinned builder and Distroless runtime images for the [October 2026 Node.js security release](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases).

## 0.1.24

### Patch Changes

- [`e159752`](https://github.com/emseepea/emseepea/commit/e15975257a93a8f519eaec4197a2e1fec5cf233d) Thanks [@tompahoward](https://github.com/tompahoward)! - Align generated starter dependencies with the authenticated Events worker release.

## 0.1.23

### Patch Changes

- [`b7665b7`](https://github.com/emseepea/emseepea/commit/b7665b76c47c1cf6af93003f5e154a5183ef8b52) Thanks [@tompahoward](https://github.com/tompahoward)! - Keep generated starter dependencies aligned with the server release across all initializer packages.

## 0.1.21

### Patch Changes

- [`2202043`](https://github.com/emseepea/emseepea/commit/22020432a80c85e3d706b6b66d8e98eb5293a061) Thanks [@tompahoward](https://github.com/tompahoward)! - Add an opt-in Events store conformance helper for disposable synthetic fixtures.
  Check shared storage, complete subscription writes, queue leases, stale workers,
  retries, and graceful reopen. Report missing queue evidence as inconclusive.
  These checks do not establish crash recovery or native client execution.

  Update generated starter projects to use the testing package when released.

## 0.1.20

### Patch Changes

- [`54e860e`](https://github.com/emseepea/emseepea/commit/54e860e43f4197ef459d54df602475066d83cd0a) Thanks [@tompahoward](https://github.com/tompahoward)! - Use testing 0.25.2 in generated starter projects. Align the initializer pins
  with the published testing package so the standard trunk push can proceed.

## 0.1.19

### Patch Changes

- [`dc9c0bf`](https://github.com/emseepea/emseepea/commit/dc9c0bf2b1bc35880a0090568e4ab0b68f7ed0a9) Thanks [@tompahoward](https://github.com/tompahoward)! - Allow the opt-in native ChatGPT runner to attach to an adopter-owned,
  already-authorized Chromium session through a loopback CDP browser WebSocket.
  Require matching browser-owner confirmation, use a separate test tab, and
  disconnect without closing the owner browser.

  Keep Chromium's sandbox enabled
  in the existing setup and profile runner. Login, MFA, CAPTCHA, consent, server
  evidence, and cleanup remain adopter-owned; live ChatGPT verification is pending.
  Initializer patches update generated projects to use the testing package.

## 0.1.18

### Patch Changes

- [`9a2a852`](https://github.com/emseepea/emseepea/commit/9a2a8529adf74e9aa7c543d0911f0b64fb47cc4d) Thanks [@tompahoward](https://github.com/tompahoward)! - Add optional native resource evidence to Codex semantic conversations. Set `nativeResources: true` to record recognized resource operations separately from application-tool calls and include their returned contents in meaning checks. The option is off by default; strict failure and isolation checks remain in force.

  The retained genuine AI evidence covers a synthetic mixed tool/resource journey. It does not qualify general resource-only discovery, independent HTTP authentication, production learner behavior or recovered failed invocations. Generated starter projects use the updated testing dependency.

## 0.1.17

### Patch Changes

- [`a3a0d6c`](https://github.com/emseepea/emseepea/commit/a3a0d6c8c2d1d75bbb9f970d9e290b287563151f) Thanks [@tompahoward](https://github.com/tompahoward)! - Reuse captured schema metadata across SDK registrations and requests while preserving input validation and published tool descriptions. Output metadata remains lazy so valid input transforms do not require an output JSON Schema.

  Generated starter projects use the updated server dependency. Performance qualification still requires the unchanged budget checks on both supported CI runtimes.

- [`a3a0d6c`](https://github.com/emseepea/emseepea/commit/a3a0d6c8c2d1d75bbb9f970d9e290b287563151f) Thanks [@tompahoward](https://github.com/tompahoward)! - Record MCP-client and Claude CLI versions as provenance without rejecting them by version number. The expected client package identity and valid version metadata remain required. Qualification still depends on native invocation, event, isolation and failure-handling checks.

  Generated starter projects use the corrected testing dependency. This patch does not add native resource-helper support or change failed-call adjudication.

## 0.1.16

### Patch Changes

- [`05f263c`](https://github.com/emseepea/emseepea/commit/05f263c4e6558434ef238686d08a566e88b94a01) Thanks [@tompahoward](https://github.com/tompahoward)! - Add an experimental, opt-in Playwright adapter for adopter-owned ChatGPT browser journeys, with dedicated local human-login setup, explicit scenario execution, scoped server observations, application assertions, and required cleanup. Playwright remains optional and ordinary framework tests do not enable browser journeys. Deterministic contract tests and intercepted Chromium fixtures verify the adapter; live ChatGPT host qualification remains pending.

## 0.1.15

### Patch Changes

- [`5b55dca`](https://github.com/emseepea/emseepea/commit/5b55dca36c5257174c1b0da6b20324dea69f3490) Thanks [@tompahoward](https://github.com/tompahoward)! - Record the installed Codex CLI version as provenance without rejecting it by version number. Qualification still requires the configured invocation and valid, complete native events, with forbidden operations and failed calls rejected.

  Generated starter projects use the corrected testing package.

## 0.1.14

### Patch Changes

- [`5d51e96`](https://github.com/emseepea/emseepea/commit/5d51e96f1eab5edf6ca815b1d2e7c0d984ad82bd) Thanks [@tompahoward](https://github.com/tompahoward)! - Preserve proxy and certificate-trust settings for isolated semantic model processes so Codex and Claude can authenticate through managed networks. Account apps, plugins, and shell tools remain disabled for Codex; unrelated service credentials remain excluded.

## 0.1.13

### Patch Changes

- [`5daabba`](https://github.com/emseepea/emseepea/commit/5daabbaa0a7a3b83cc0ab0c47e9abf372926ef0b) Thanks [@tompahoward](https://github.com/tompahoward)! - Release the maintained initializers with their current `@emseepea/testing` development dependency.

## 0.1.12

### Patch Changes

- [`99785c5`](https://github.com/emseepea/emseepea/commit/99785c5a6a373047a68f3fad8388c79c15a40857) Thanks [@tompahoward](https://github.com/tompahoward)! - Publish new immutable initializer versions whose generated projects use
  `@emseepea/testing@0.23.1`.

## 0.1.11

### Patch Changes

- [`a51fbbc`](https://github.com/emseepea/emseepea/commit/a51fbbc76923e4ed32192ce603e51c9d65a481a3) Thanks [@tompahoward](https://github.com/tompahoward)! - Remove the three-call ceiling from native Claude and Codex semantic conversations.
  Remove Claude’s native four-turn flag, which otherwise blocks longer journeys.
  Keep advertised-tool checks, timeouts, output checks, and tool-free judge limits.
  Remove the CLI evidence validator’s matching ceiling and turn-count formula
  while preserving complete call evidence and independent judgments. Add a real four-read
  qualification journey and update generated projects and testing guidance.

## 0.1.10

### Patch Changes

- [`4fa588d`](https://github.com/emseepea/emseepea/commit/4fa588d19832a6388443787e87f27dd48016d56e) Thanks [@tompahoward](https://github.com/tompahoward)! - Complete annotation override validation by preserving defaults for explicitly
  undefined flags and rejecting null configuration. Verify composed lifecycle
  and hook effects through real MCP clients and fresh packed installs. Update
  generated projects to the new feedback version and deploy the guidance.

## 0.1.9

### Patch Changes

- [`968f41e`](https://github.com/emseepea/emseepea/commit/968f41ec83bda45bd6872a96c1ec8f82930078df) Thanks [@tompahoward](https://github.com/tompahoward)! - Add authenticated private resource inventory listing to protected resource
  templates. Callbacks receive the validated caller and bounded query position;
  opaque cursors expire fifteen minutes after the first page and remain local to
  the serving process. Reads recheck access. Document ownership, authorization,
  live pagination, and restart behavior.

  Refresh initializer dependency versions for the new server release.

## 0.1.8

### Patch Changes

- [`b243edd`](https://github.com/emseepea/emseepea/commit/b243edd94ae68c1151f44f524164b30bf7401c64) Thanks [@tompahoward](https://github.com/tompahoward)! - Upgrade the MCP client to 2.2.0 to address GHSA-6qxp-vccf-f47h. Update generated starters to use the patched testing package and client while retaining the existing server SDK and runtime behavior.

## 0.1.7

### Patch Changes

- [#142](https://github.com/emseepea/emseepea/pull/142) [`632f71b`](https://github.com/emseepea/emseepea/commit/632f71b2c3d0d80fe0def2a0642f680c2d520c84) Thanks [@github-actions](https://github.com/apps/github-actions)! - Add collection-aware feedback submission, protected operator retrieval, and
  owner-scoped `feedback.submitted` events. Customer-facing servers submit
  customer feedback only. Internal servers submit internal feedback and monitor
  or read their authorized collections while the support backend remains
  authoritative.

  Add independently authorized subscription refresh, owner-specific event
  catalogues, and targeted publication. Document account isolation, exact record
  retrieval, durable storage, and customer and internal configuration.

  Refresh generated starters to use the updated server and feedback packages.

## 0.1.5

### Patch Changes

- [`68ee96c`](https://github.com/emseepea/emseepea/commit/68ee96c9a6807c14e2c4c53f934fd36c070ac038) Thanks [@tompahoward](https://github.com/tompahoward)! - Refresh generated starter dependencies to the matching Em See Pea server version.

## 0.1.4

### Patch Changes

- [`97cbec5`](https://github.com/emseepea/emseepea/commit/97cbec5aef7e56f1bc63a21a1a0eae9d3e96216f) Thanks [@tompahoward](https://github.com/tompahoward)! - Update starter projects to use the MCP Events server and matching testing package versions.

## 0.1.3

### Patch Changes

- [`77a924e`](https://github.com/emseepea/emseepea/commit/77a924ed632181d8ea02a282c077ac40c03b129e) Thanks [@tompahoward](https://github.com/tompahoward)! - Update starter projects to use the new server and testing package versions.

## 0.1.2

### Patch Changes

- [`bc68069`](https://github.com/emseepea/emseepea/commit/bc6806999fc976cdf98d1c01b2269de486b7de05) Thanks [@tompahoward](https://github.com/tompahoward)! - New projects include the updated semantic conversation testing package.

## 0.1.1

### Patch Changes

- [`8b62897`](https://github.com/emseepea/emseepea/commit/8b62897a5a6130cfeda56ffb991ea3c6877191c5) Thanks [@tompahoward](https://github.com/tompahoward)! - Update Fastify to 5.12.5 to address advisories reported by the OSV vulnerability database, and update the server version used by the initializer templates.

## 0.1.0

### Minor Changes

- [`a135961`](https://github.com/emseepea/emseepea/commit/a135961743d22fd3d1617f64b911c9e7f93bd7d9) Thanks [@tompahoward](https://github.com/tompahoward)! - Assign fresh versions to the pending package set. An abandoned release attempt
  published some earlier versions from different commits, so new versions are
  needed for one checked release.

### Patch Changes

- [`a2d23fa`](https://github.com/emseepea/emseepea/commit/a2d23faf9cd970ea05263576680e9e57ad363fbd) Thanks [@tompahoward](https://github.com/tompahoward)! - Run independent tests of answer meaning at the same time while keeping each test's evaluations sequential. Saved evidence remains complete and in its original order.

## 0.0.46

### Patch Changes

- [`79c7097`](https://github.com/emseepea/emseepea/commit/79c7097cad441701c9d49fbf356a3e74eb2c85ed) Thanks [@tompahoward](https://github.com/tompahoward)! - Package READMEs now identify Em See Pea as beta and link to its breaking-change, security-fix, and support limits. The root README and website now distinguish verified MCP 2026-07-28 Streamable HTTP coverage and a five-revision compatibility subset from optional gaps. They also separate supported Node.js versions from versions exercised in continuous integration. Runtime behaviour is unchanged.

## 0.0.45

### Patch Changes

- [`6a6abdd`](https://github.com/emseepea/emseepea/commit/6a6abddabe158c406c82a0fef6edd7147a4b99e2) Thanks [@tompahoward](https://github.com/tompahoward)! - Start new projects on a server version that works behind a load balancer which adds to `x-forwarded-for`

  Each starter pins a version of the server package, and a project you create
  from it uses that version. That pin now points at a server version that reads
  the `x-forwarded-for` header differently. The header holds a list of addresses.
  The server now finds the client by counting backwards from the last entry.

  You can therefore run a project from one of these starters behind a load
  balancer that adds its own address to that header. To do that, set
  `forwardedHops` in the production deployment profile. On the previous pin the
  server started but refused every request that arrived through such a balancer.

  Before you set `forwardedHops`, read the note in this release's
  `@emseepea/server` entry. A count higher than the real number of proxies is the
  dangerous mistake: the server then reads a value the caller supplied, and the
  rate limit never catches that caller. Nothing reports it. Count the entries
  your own deployment actually adds after your address, and use that number.

  Nothing changes for a project that does not set `forwardedHops`. The default
  is `0`, which is the behaviour the previous pin had.

## 0.0.43

### Patch Changes

- [`ed936ec`](https://github.com/emseepea/emseepea/commit/ed936ec494c9c5e5f70f9ee7677b886dcc2354f7) Thanks [@tompahoward](https://github.com/tompahoward)! - Start new projects on the release that publishes result schemas open

  Each starter pins a version of the server package. Projects you create from it
  use that version. That pin now points at the release that publishes result
  schemas open. A project you start from one of these starters begins with result
  schemas that a client can tolerate a new field in.

  Two starters, `@emseepea/create-html-ui-server` and
  `@emseepea/create-react-ui-server`, also carry a copy of the shared example
  result schema. That copy is open now too, so the schema you would copy from
  publishes an open contract rather than a closed one.

  You do not need to do anything. This only affects projects created after this
  release.

## 0.0.42

### Patch Changes

- [#116](https://github.com/emseepea/emseepea/pull/116) [`0b6b5ae`](https://github.com/emseepea/emseepea/commit/0b6b5ae5e58d39ff2fe2edc14b01571677f382b6) Thanks [@tompahoward](https://github.com/tompahoward)! - ## What changed

  Tool result schemas are now published open by default. An open schema allows
  fields it does not list. A closed schema rejects them.

  A tool result declared with `z.object` (Zod, the default schema library) now
  publishes a schema that permits unknown fields. You can add a result field later
  without breaking a client that validates against an older copy of that schema.

  ## Migration: re-capture your baselines once

  This release needs one action from you. Upgrading alone is not enough.

  After upgrading, the contract checker compares your new schemas against your
  baselines and flags a break. Your baselines are the stored copies of the schemas
  you published last time.

  The break is named `output-additional-properties-changed`. It is reported once for
  every object in an affected result schema, so a schema with nested objects reports
  several breaks.

  If your result schema uses `$defs` — the JSON Schema keyword for reusable
  sub-schemas — the checker reports a second break at the same location, because it
  cannot categorise a change inside a `$defs` entry. That break is named
  `unclassified-schema-change`.

  Both breaks are expected here. Re-capture your baselines once after upgrading, with
  `emseepea-contract capture`. Both breaks then stop being reported. Reporting them
  once is how the change stays visible rather than silent.

  ## How to keep a result schema closed

  A declaration stays closed only if it closes both directions:

  - input — what the caller may send
  - output — what the tool returns

  These stay closed. Nothing changes for them:

  1. `z.strictObject`.
  2. A hand-written JSON Schema that closes both directions.

  One case now opens: a declaration that closes output only.

  That case has one exception. To open the output, the framework pairs each object in
  the input shape with an object in the output shape. If the two shapes differ too
  much to pair, the schema stays closed.

  ## What did not change

  Result values. A handler can still return only the keys its result schema declares,
  and a response still carries only declared fields. The published schema states what
  a client must tolerate; it does not widen what the server sends.

  ## For maintainers publishing this release

  Publish every affected `create-*` package in the same release as the
  `@emseepea/server` version it pins, so the whole set can be verified together.

## 0.0.41

### Patch Changes

- [`6af8aca`](https://github.com/emseepea/emseepea/commit/6af8aca9c33f54753c31c31c6170f0c3afb82383) Thanks [@tompahoward](https://github.com/tompahoward)! - Add an opt-in `check` policy module to `emseepea-contract` for application-owned legacy baseline migration, normalization, and comparison. The CLI keeps discovery, extraction, redaction, diagnostics, and exit codes, while existing checks without a policy keep their current behavior.

  Release every affected public initializer package together with the generated `@emseepea/testing` package it uses for development. This ensures that all affected packages are included in the release and can be verified.

## 0.0.40

### Patch Changes

- [`3d27143`](https://github.com/emseepea/emseepea/commit/3d27143d184ede761763bcd267fe650df9bad013) Thanks [@tompahoward](https://github.com/tompahoward)! - Release each public initializer with its generated `@emseepea/testing@0.15.0` development dependency so every affected package is included in the release and can be verified.

## 0.0.39

### Patch Changes

- [`9eed174`](https://github.com/emseepea/emseepea/commit/9eed174d916de6280eae9f5f52467fb7d6a18769) Thanks [@tompahoward](https://github.com/tompahoward)! - Update initializer manifests to use `@emseepea/server@0.14.0`.

## 0.0.38

### Patch Changes

- [`95c2f05`](https://github.com/emseepea/emseepea/commit/95c2f054af1b38560f65489641d9c92782df0430) Thanks [@tompahoward](https://github.com/tompahoward)! - Update the initializer's development dependency on `@emseepea/testing` to
  `0.14.0`. This changes repository checks only; generated applications do not
  gain a runtime dependency, and the update does not prove public-host
  compatibility.

## 0.0.37

### Patch Changes

- [`12f06ce`](https://github.com/emseepea/emseepea/commit/12f06ce22fc320e9008ff67434eb72119c84c72b) Thanks [@tompahoward](https://github.com/tompahoward)! - Allow `defineMcpAppResource` callers to preserve an established
  `text/html+skybridge` contract. The existing `text/html;profile=mcp-app`
  default remains unchanged, and the selected value is used for both resource
  listing and returned content.

## 0.0.36

### Patch Changes

- [`9214959`](https://github.com/emseepea/emseepea/commit/9214959269de548f39c9de4d35aa2212ab3ec17a) Thanks [@tompahoward](https://github.com/tompahoward)! - Add reusable WCAG contrast-ratio and assertion helpers so applications can test
  their own opaque sRGB color pairs without reimplementing the WCAG luminance and
  contrast calculations. This release also aligns the embedded
  `@emseepea/testing` dependency in all 11 initializers.

## 0.0.35

### Patch Changes

- [`6d47e72`](https://github.com/emseepea/emseepea/commit/6d47e72ce797e12b2348268a63f00d8753d2980d) Thanks [@tompahoward](https://github.com/tompahoward)! - Add deterministic published MCP contract baselines and direction-aware compatibility checks for tools, schemas, resources, UI metadata, MIME types, and Content Security Policy. Keep the initializers' embedded testing dependency aligned with this release.

## 0.0.34

### Patch Changes

- [`4d2c4c5`](https://github.com/emseepea/emseepea/commit/4d2c4c5e2df1c7bf626f704b6fe2a0d7cfd92174) Thanks [@tompahoward](https://github.com/tompahoward)! - Add `defineMcpAppResource` to package a Model Context Protocol (MCP) App HTML
  resource with matching MCP Apps `ui` metadata and ChatGPT Apps compatibility
  aliases. The helper validates the URI, script, language, and content security
  policy (CSP) when the resource is defined. Update the React UI starter to use
  the helper; keep the other starters' embedded server dependency aligned with
  this release.

## 0.0.33

### Patch Changes

- [`2e1258e`](https://github.com/emseepea/emseepea/commit/2e1258ea3eb04bd2b7cbf048e8056654f065a797) Thanks [@tompahoward](https://github.com/tompahoward)! - Release the initializer packages with manifests that use
  `@emseepea/server@0.12.0`.

## 0.0.32

### Patch Changes

- [`df98a2a`](https://github.com/emseepea/emseepea/commit/df98a2a1d63ecf57a48f45fe528af757fd05a635) Thanks [@tompahoward](https://github.com/tompahoward)! - Release the initializer packages with manifests that use
  `@emseepea/server@0.11.2`.

## 0.0.31

### Patch Changes

- [`aba65fa`](https://github.com/emseepea/emseepea/commit/aba65faf63b00b62ab4503fdeecc42120be88667) Thanks [@tompahoward](https://github.com/tompahoward)! - Release the initializer packages with manifests that use `@emseepea/server@0.11.1`.

## 0.0.30

### Patch Changes

- [`681095e`](https://github.com/emseepea/emseepea/commit/681095ee11d5bb4343d7b0c1230c63242abaefac) Thanks [@tompahoward](https://github.com/tompahoward)! - Release initializer manifests with the updated MCP Apps host simulator testing dependency.

## 0.0.29

### Patch Changes

- [`cb69374`](https://github.com/emseepea/emseepea/commit/cb693744387d52d31c463c939094282efb216c6c) Thanks [@tompahoward](https://github.com/tompahoward)! - Add a validated, accessible tool-result view model and native renderer, React
  and Svelte `ResultCard` components, and standards-first MCP Apps lifecycle
  bindings. Update the React UI server example to use the public result APIs.

## 0.0.28

### Patch Changes

- [`34bd2b3`](https://github.com/emseepea/emseepea/commit/34bd2b3ca147cd359bc22ac06aa8a78f9044d69c) Thanks [@tompahoward](https://github.com/tompahoward)! - Add checked protocol-native MCP tool results while preserving existing structured convenience handlers.

## 0.0.27

### Patch Changes

- [`2c97dfb`](https://github.com/emseepea/emseepea/commit/2c97dfbb4cb0dd422675ea77fbe40ba35cbf2e54) Thanks [@tompahoward](https://github.com/tompahoward)! - Document and preserve the intentional rejection of deprecated MCP Sampling.

## 0.0.26

### Patch Changes

- [`4da6f31`](https://github.com/emseepea/emseepea/commit/4da6f31a9885c4613001545fcfefbd246a75fa6f) Thanks [@tompahoward](https://github.com/tompahoward)! - Generated starters now install `@emseepea/server@0.10.1` and matching Em See Pea package versions.

## 0.0.25

### Patch Changes

- [`89f450d`](https://github.com/emseepea/emseepea/commit/89f450dfb1daf662dcd1ae4c4ec0bf7619dfe24b) Thanks [@tompahoward](https://github.com/tompahoward)! - Add optional checked client roots through MCP input-required rounds. Direct
  tools, resources, resource templates, and prompts can request workspace roots.
  Validate roots before handlers run and preserve authorization on every round.

## 0.0.24

### Patch Changes

- [#69](https://github.com/emseepea/emseepea/pull/69) [`7454904`](https://github.com/emseepea/emseepea/commit/7454904f4561a966ac72063f4a9ce2eda2c37578) Thanks [@tompahoward](https://github.com/tompahoward)! - Add safe production container builds to every standalone initializer, backed by
  a fail-closed deployment-file loader and centralized npm commands.

## 0.0.23

### Patch Changes

- [`3c5c0f4`](https://github.com/emseepea/emseepea/commit/3c5c0f47aaeefc04476a666dbb57a9cad72d2ee3) Thanks [@tompahoward](https://github.com/tompahoward)! - Update every initializer to generate projects with `@emseepea/server` 0.9.0 and its request-scoped client logging API.

## 0.0.22

### Patch Changes

- [`7843b73`](https://github.com/emseepea/emseepea/commit/7843b73e816bd8cdb2963f71ba77a877fd98b693) Thanks [@tompahoward](https://github.com/tompahoward)! - Support five named legacy Model Context Protocol (MCP) revisions through the existing stateless POST endpoint while retaining MCP 2026-07-28 as the active protocol target.
  Refresh every maintained initializer so newly generated projects install this server release.

## 0.0.21

### Patch Changes

- [`79efc97`](https://github.com/emseepea/emseepea/commit/79efc975b2e7ec820b4fc3f3529c9bb0144fd75a) Thanks [@tompahoward](https://github.com/tompahoward)! - Regenerate every maintained initializer so new projects install
  @emseepea/server 0.7.0, @emseepea/feedback 0.2.1, and @emseepea/testing 0.9.4.

## 0.0.20

### Patch Changes

- [`da97d77`](https://github.com/emseepea/emseepea/commit/da97d777f4bfe7081c04ccf593568733d010a7b0) Thanks [@tompahoward](https://github.com/tompahoward)! - Keep the user's original request primary after feedback is submitted. The
  feedback result now reminds the AI to finish that request and disclose the
  specific observation, while routine successful tool use is explicitly excluded
  from feedback.

## 0.0.19

### Patch Changes

- [`8925636`](https://github.com/emseepea/emseepea/commit/8925636bd8ca24cab7c22c73ec89d9de3e5ed17f) Thanks [@tompahoward](https://github.com/tompahoward)! - Allow successful semantic checks to accept one optional positive feedback call
  after their exact primary tool calls. Also prove that the feedback call
  succeeded and was openly described.

## 0.0.18

### Patch Changes

- [`1518f94`](https://github.com/emseepea/emseepea/commit/1518f9409d76b0306fd745190323798d7ade2af2) Thanks [@tompahoward](https://github.com/tompahoward)! - Allow deliberately unsuccessful semantic journeys to accept either no tool
  call or one named feedback call, while still rejecting unrelated or duplicate
  calls. Keep successful starter journeys strict about negative feedback.

## 0.0.17

### Patch Changes

- [`55d7853`](https://github.com/emseepea/emseepea/commit/55d785354ffd1081e44b5803033bc6cfb7ba7add) Thanks [@tompahoward](https://github.com/tompahoward)! - Add optional detailed feedback submissions, protected append-only support
  conversations, PostgreSQL and Firestore storage, GitHub Issues and Zendesk HTTP
  adapters, authenticated provider event ingestion, and typed application hooks.

  Allow every server factory to compose optional tools through `additionalTools`.
  Add a semantic assertion that successful application journeys did not record
  negative feedback, and run it against the real feedback tool in every starter.

## 0.0.16

### Patch Changes

- [`9cde41d`](https://github.com/emseepea/emseepea/commit/9cde41d1fb5586ab98706b9c65c2dfc51cffd13f) Thanks [@tompahoward](https://github.com/tompahoward)! - Keep permission-hidden empty catalogues out of native model evaluation clients.

## 0.0.15

### Patch Changes

- [`aad5a79`](https://github.com/emseepea/emseepea/commit/aad5a7963ae6108918f8b98742b882524a205d3a) Thanks [@tompahoward](https://github.com/tompahoward)! - Add typed authentication, permission-shaped discovery, and framework-redacted
  observability adapters. Every initializer now demonstrates open and protected
  composition from the same app factory. Retire the redundant sign-in initializer.

## 0.0.14

### Patch Changes

- [`0649825`](https://github.com/emseepea/emseepea/commit/064982503d6b86efbef42d1253bb944737163357) Thanks [@tompahoward](https://github.com/tompahoward)! - Publish the updated maintained initializers so generated projects use @emseepea/testing 0.5.3 and link to the expanded template comparison.

## 0.0.13

### Patch Changes

- [`b4104e8`](https://github.com/emseepea/emseepea/commit/b4104e80ca75bd851641a146695c501f0f9865bd) Thanks [@tompahoward](https://github.com/tompahoward)! - Identify the failed answer trial and retain its safe provider failure category.

## 0.0.12

### Patch Changes

- [`6f2ca9e`](https://github.com/emseepea/emseepea/commit/6f2ca9e60d7aca21965ed2f24ce9f85e582fe478) Thanks [@tompahoward](https://github.com/tompahoward)! - Generate projects with the latest inspectable semantic test diagnostics. Publish
  the PostgreSQL multi-instance initializer.

## 0.0.11

### Patch Changes

- [`6a0058f`](https://github.com/emseepea/emseepea/commit/6a0058f85746a4ee4cc5e7783da6b82cba2ea326) Thanks [@tompahoward](https://github.com/tompahoward)! - Run semantic conversations through the provider's native MCP client. User
  messages now reach the model unchanged, tool assertions come from native tool
  events, and the removed `prepare()` API can no longer inject harness-created
  context. The testing API and guide explain the evidence boundary.

## 0.0.10

### Patch Changes

- [`6c6d544`](https://github.com/emseepea/emseepea/commit/6c6d544ed45b8b4bb7b1f83a8f4e9efcea171f9a) Thanks [@tompahoward](https://github.com/tompahoward)! - Make validated structured tool data the default result. Tool handlers can omit
  custom text, and Em See Pea will return the same data as `structuredContent`
  and serialized JSON text for compatibility. The maintained tool examples now
  demonstrate this smaller pattern.

## 0.0.9

### Patch Changes

- [`cec4ca3`](https://github.com/emseepea/emseepea/commit/cec4ca372b27978041668223ed76a368dd012d56) Thanks [@tompahoward](https://github.com/tompahoward)! - Describe every public example input and output property in the MCP schemas sent to clients.

## 0.0.8

### Patch Changes

- [`7053c47`](https://github.com/emseepea/emseepea/commit/7053c4719a6ec55ce8d09c3381e040c503118749) Thanks [@tompahoward](https://github.com/tompahoward)! - Remove repeated schema declarations and use matching schema variable names in maintained starter code and framework guidance.

## 0.0.7

### Patch Changes

- [`37f35ef`](https://github.com/emseepea/emseepea/commit/37f35ef84484edbd1fe5d07a192f49fb7379ee3a) Thanks [@tompahoward](https://github.com/tompahoward)! - Add clearer semantic tests for each starter, including short follow-up prompts, while limiting the number of AI-judged assertions.

## 0.0.6

### Patch Changes

- [`aa69cba`](https://github.com/emseepea/emseepea/commit/aa69cbaacbeaa9f7cf92b1f2b4d9bbb63b68f8df) Thanks [@tompahoward](https://github.com/tompahoward)! - Replace configuration-object semantic tests with readable, multi-turn
  conversation tests. Assert exact tool calls, literal response content, and
  model-judged response meaning with focused helpers built on Node assertions and
  the existing isolated Em See Pea judge.

## 0.0.5

### Patch Changes

- [`e1b4aba`](https://github.com/emseepea/emseepea/commit/e1b4aba3d829c931c892a79915d0c5eb7a54789a) Thanks [@tompahoward](https://github.com/tompahoward)! - Generate projects with the released Em See Pea server version.

## 0.0.4

### Patch Changes

- [`8ed59f9`](https://github.com/emseepea/emseepea/commit/8ed59f945e62544a034b8a88b88f8ceed08cb234) Thanks [@tompahoward](https://github.com/tompahoward)! - Rename each example directory to match its initializer command and package name,
  use one garden pea theme throughout, and publish every public package on npm's
  default `latest` channel. Update links, documentation, tests, scripts, and
  generated projects to match.

## 0.0.3

### Patch Changes

- [`1888482`](https://github.com/emseepea/emseepea/commit/188848205e0f488e7cd5700dd7a15b28a915ae43) Thanks [@tompahoward](https://github.com/tompahoward)! - Document schema-declared pass-through mapping and update the API-backed starter
  to preserve new valid provider values without a release. Colocate every public
  initializer package with its maintained example source.

## 0.0.2

### Patch Changes

- [`cff3470`](https://github.com/emseepea/emseepea/commit/cff347076c81ebdc74c5b6ee5d436dbd99134e77) Thanks [@tompahoward](https://github.com/tompahoward)! - Add opt-in deterministic startup discovery for capability modules, reject undeclared mapped output properties at compile time, and update the starters to use discovery.

## 0.0.1

### Patch Changes

- [`dae6e45`](https://github.com/emseepea/emseepea/commit/dae6e4589e6c079c730d099b7bd104fc68b4005f) Thanks [@tompahoward](https://github.com/tompahoward)! - Add standalone npm initializers for all eight maintained server examples.
