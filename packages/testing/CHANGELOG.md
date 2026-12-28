# @emseepea/testing

## 0.26.19

### Patch Changes

- [`58b1825`](https://github.com/emseepea/emseepea/commit/58b182581f47bcdc1f4aef716f08c526f73866ce) Thanks [@tompahoward-agent](https://github.com/tompahoward-agent)! - Codex semantic tests now recognize paired Code Mode `exec` events in conversations with advertised tools. The runner checks each nested MCP call against the test server's tools and still rejects shell commands.

## 0.26.18

### Patch Changes

- Updated dependencies [[`0f43d5d`](https://github.com/emseepea/emseepea/commit/0f43d5d4e04b84b79a806d5cf84878b4b42935ee)]:
  - @emseepea/server@0.28.0

## 0.26.17

### Patch Changes

- Updated dependencies [[`ce388e0`](https://github.com/emseepea/emseepea/commit/ce388e096dce192a8feb614e7ce42a749da9b1db)]:
  - @emseepea/server@0.27.0

## 0.26.16

### Patch Changes

- Updated dependencies [[`0139e6e`](https://github.com/emseepea/emseepea/commit/0139e6e25e08bc7059db2a245dba39c7d4fc9d95)]:
  - @emseepea/server@0.26.1

## 0.26.15

### Patch Changes

- [`ad1f95d`](https://github.com/emseepea/emseepea/commit/ad1f95dc9e4815b8b9edffaac8f635c6cdda6ca3) Thanks [@tompahoward](https://github.com/tompahoward)! - Retain completed Codex MCP application-error results in semantic conversation evidence so tests can assess the model's recovery answer. Provider, transport, malformed-event and incomplete-turn failures remain fatal.
- Updated dependencies [[`4e76fa2`](https://github.com/emseepea/emseepea/commit/4e76fa2dae2e7abbb389765123dba538e9c0e6d4)]:
  - @emseepea/server@0.26.0

## 0.26.14

### Patch Changes

- [`b15cc35`](https://github.com/emseepea/emseepea/commit/b15cc3547cfe97f9b10ee601dc0546f1e68e1c7c) Thanks [@tompahoward](https://github.com/tompahoward)! - Retain ordered visible Claude assistant messages in semantic evidence and conversation turns, separately from the final response. Exclude hidden reasoning and preserve final-response assertions.

## 0.26.13

### Patch Changes

- [`e96e09a`](https://github.com/emseepea/emseepea/commit/e96e09adf61e1d0daee47d2ed31daab3be819253) Thanks [@tompahoward](https://github.com/tompahoward)! - Give semantic meaning judges initialized server instructions and advertised tool metadata as evidence. This lets judges distinguish a URL supplied by the server from an invented URL. Treat the context as data, and reject known configured secrets before judgment or retention. Preserve existing answer trials, meaning assertions and failure rules. Update starter projects to use the patched testing package.
- Updated dependencies [[`e96e09a`](https://github.com/emseepea/emseepea/commit/e96e09adf61e1d0daee47d2ed31daab3be819253)]:
  - @emseepea/server@0.25.10

## 0.26.12

### Patch Changes

- Updated dependencies [[`8cf7d6d`](https://github.com/emseepea/emseepea/commit/8cf7d6d4218944f88ffb27f94b39f4fb860b566c)]:
  - @emseepea/server@0.25.9

## 0.26.10

### Patch Changes

- Updated dependencies [[`db836c6`](https://github.com/emseepea/emseepea/commit/db836c66d4a9f2ef3daeb5f36640d43ebd59ead1)]:
  - @emseepea/server@0.25.7

## 0.26.9

### Patch Changes

- Updated dependencies [[`32496d2`](https://github.com/emseepea/emseepea/commit/32496d2f713ca4e2dd1b70001733402a8da26276)]:
  - @emseepea/server@0.25.6

## 0.26.8

### Patch Changes

- Updated dependencies [[`aaacafd`](https://github.com/emseepea/emseepea/commit/aaacafd2e9c296bab85a8a6c02c7284951f2404b)]:
  - @emseepea/server@0.25.5

## 0.26.7

### Patch Changes

- Updated dependencies [[`7492104`](https://github.com/emseepea/emseepea/commit/749210473633c6ee1accfffe326e2ecd9287e34a)]:
  - @emseepea/server@0.25.4

## 0.26.6

### Patch Changes

- Updated dependencies [[`a4565b9`](https://github.com/emseepea/emseepea/commit/a4565b9fb12523370374513e00f61f04ac758a35), [`7541d20`](https://github.com/emseepea/emseepea/commit/7541d204315382e555a84f5907c90d27f759a72a)]:
  - @emseepea/server@0.25.3

## 0.26.4

### Patch Changes

- Updated dependencies [[`8ff804f`](https://github.com/emseepea/emseepea/commit/8ff804f7ec52d356454c79ed1fbffda491d7ec62)]:
  - @emseepea/server@0.25.1

## 0.26.3

### Patch Changes

- Updated dependencies [[`b735c3c`](https://github.com/emseepea/emseepea/commit/b735c3c07213d5c1352edef3a4c382b4fbb0ca09)]:
  - @emseepea/server@0.25.0

## 0.26.2

### Patch Changes

- [`78737bd`](https://github.com/emseepea/emseepea/commit/78737bd03fe9593f23b9c648f51c93c72687632c) Thanks [@tompahoward](https://github.com/tompahoward)! - Report distinct safe failure categories for native Claude evaluation errors without retaining provider payloads. Existing model and tool qualification checks remain unchanged.
- Updated dependencies [[`166390c`](https://github.com/emseepea/emseepea/commit/166390c92b423fbf455db4a9037bf8d08e1f4e7d), [`eaad8df`](https://github.com/emseepea/emseepea/commit/eaad8df4c5b5eaa61fbf0bb5c05931e56b562e7c), [`08b27b5`](https://github.com/emseepea/emseepea/commit/08b27b59c2cc7213eb1329d67283ce31967b18a1), [`d363798`](https://github.com/emseepea/emseepea/commit/d36379823b3ba96777f668e163212a785542dced), [`7ae0881`](https://github.com/emseepea/emseepea/commit/7ae088187a799c6919319200506575b69870d4fc), [`2625c56`](https://github.com/emseepea/emseepea/commit/2625c56bc3b4d384fd8d6b17ec1221f679a783d1)]:
  - @emseepea/server@0.24.1

## 0.26.0

### Minor Changes

- [`2202043`](https://github.com/emseepea/emseepea/commit/22020432a80c85e3d706b6b66d8e98eb5293a061) Thanks [@tompahoward](https://github.com/tompahoward)! - Add an opt-in Events store conformance helper for disposable synthetic fixtures.
  Check shared storage, complete subscription writes, queue leases, stale workers,
  retries, and graceful reopen. Report missing queue evidence as inconclusive.
  These checks do not establish crash recovery or native client execution.

  Update generated starter projects to use the testing package when released.

## 0.25.2

### Patch Changes

- [`331b351`](https://github.com/emseepea/emseepea/commit/331b3516ba0c48e515c6c2ef8e47c0a453b186fc) Thanks [@tompahoward](https://github.com/tompahoward)! - Document and test that native ChatGPT resource reads remain distinct bounded evidence from tool-returned resource links.

## 0.25.1

### Patch Changes

- [`dc9c0bf`](https://github.com/emseepea/emseepea/commit/dc9c0bf2b1bc35880a0090568e4ab0b68f7ed0a9) Thanks [@tompahoward](https://github.com/tompahoward)! - Allow the opt-in native ChatGPT runner to attach to an adopter-owned,
  already-authorized Chromium session through a loopback CDP browser WebSocket.
  Require matching browser-owner confirmation, use a separate test tab, and
  disconnect without closing the owner browser.

  Keep Chromium's sandbox enabled
  in the existing setup and profile runner. Login, MFA, CAPTCHA, consent, server
  evidence, and cleanup remain adopter-owned; live ChatGPT verification is pending.
  Initializer patches update generated projects to use the testing package.

## 0.25.0

### Minor Changes

- [`9a2a852`](https://github.com/emseepea/emseepea/commit/9a2a8529adf74e9aa7c543d0911f0b64fb47cc4d) Thanks [@tompahoward](https://github.com/tompahoward)! - Add optional native resource evidence to Codex semantic conversations. Set `nativeResources: true` to record recognized resource operations separately from application-tool calls and include their returned contents in meaning checks. The option is off by default; strict failure and isolation checks remain in force.

  The retained genuine AI evidence covers a synthetic mixed tool/resource journey. It does not qualify general resource-only discovery, independent HTTP authentication, production learner behavior or recovered failed invocations. Generated starter projects use the updated testing dependency.

## 0.24.1

### Patch Changes

- [`a3a0d6c`](https://github.com/emseepea/emseepea/commit/a3a0d6c8c2d1d75bbb9f970d9e290b287563151f) Thanks [@tompahoward](https://github.com/tompahoward)! - Record MCP-client and Claude CLI versions as provenance without rejecting them by version number. The expected client package identity and valid version metadata remain required. Qualification still depends on native invocation, event, isolation and failure-handling checks.

  Generated starter projects use the corrected testing dependency. This patch does not add native resource-helper support or change failed-call adjudication.

- Updated dependencies [[`a3a0d6c`](https://github.com/emseepea/emseepea/commit/a3a0d6c8c2d1d75bbb9f970d9e290b287563151f)]:
  - @emseepea/server@0.23.1

## 0.24.0

### Minor Changes

- [`05f263c`](https://github.com/emseepea/emseepea/commit/05f263c4e6558434ef238686d08a566e88b94a01) Thanks [@tompahoward](https://github.com/tompahoward)! - Add an experimental, opt-in Playwright adapter for adopter-owned ChatGPT browser journeys, with dedicated local human-login setup, explicit scenario execution, scoped server observations, application assertions, and required cleanup. Playwright remains optional and ordinary framework tests do not enable browser journeys. Deterministic contract tests and intercepted Chromium fixtures verify the adapter; live ChatGPT host qualification remains pending.

## 0.23.6

### Patch Changes

- [`5b55dca`](https://github.com/emseepea/emseepea/commit/5b55dca36c5257174c1b0da6b20324dea69f3490) Thanks [@tompahoward](https://github.com/tompahoward)! - Record the installed Codex CLI version as provenance without rejecting it by version number. Qualification still requires the configured invocation and valid, complete native events, with forbidden operations and failed calls rejected.

  Generated starter projects use the corrected testing package.

## 0.23.5

### Patch Changes

- [`5d51e96`](https://github.com/emseepea/emseepea/commit/5d51e96f1eab5edf6ca815b1d2e7c0d984ad82bd) Thanks [@tompahoward](https://github.com/tompahoward)! - Preserve proxy and certificate-trust settings for isolated semantic model processes so Codex and Claude can authenticate through managed networks. Account apps, plugins, and shell tools remain disabled for Codex; unrelated service credentials remain excluded.

## 0.23.4

### Patch Changes

- [`2134824`](https://github.com/emseepea/emseepea/commit/2134824a4f3334c0aff1518e7aac30453da16d0f) Thanks [@tompahoward](https://github.com/tompahoward)! - Isolate Codex semantic tests from account apps and plugins while preserving the configured test MCP server.

## 0.23.2

### Patch Changes

- [`bc20473`](https://github.com/emseepea/emseepea/commit/bc2047316786ade1fce27986b897613d9155f57e) Thanks [@tompahoward](https://github.com/tompahoward)! - Retain bounded categorical Codex failure evidence and capped forbidden-item counts without storing raw provider diagnostics.

## 0.23.1

### Patch Changes

- [`1cd005e`](https://github.com/emseepea/emseepea/commit/1cd005ec02d872dc5889d6dec37d007bd7a592a6) Thanks [@tompahoward](https://github.com/tompahoward)! - Explicitly disable the Codex CLI's stable `shell_tool` and `unified_exec` features during semantic checks. If the installed CLI rejects either setting, qualification fails without retrying with local execution enabled.

## 0.23.0

### Minor Changes

- [`ff098e4`](https://github.com/emseepea/emseepea/commit/ff098e4ec9d7a895bd211870c2b6f58b7d53b25a) Thanks [@tompahoward](https://github.com/tompahoward)! - Add bounded semantic tool-selection assertions and read-only tool outcomes for data-dependent native MCP journeys.

## 0.22.0

### Minor Changes

- [`a51fbbc`](https://github.com/emseepea/emseepea/commit/a51fbbc76923e4ed32192ce603e51c9d65a481a3) Thanks [@tompahoward](https://github.com/tompahoward)! - Remove the three-call ceiling from native Claude and Codex semantic conversations.
  Remove Claude’s native four-turn flag, which otherwise blocks longer journeys.
  Keep advertised-tool checks, timeouts, output checks, and tool-free judge limits.
  Remove the CLI evidence validator’s matching ceiling and turn-count formula
  while preserving complete call evidence and independent judgments. Add a real four-read
  qualification journey and update generated projects and testing guidance.

## 0.21.7

### Patch Changes

- Updated dependencies [[`968f41e`](https://github.com/emseepea/emseepea/commit/968f41ec83bda45bd6872a96c1ec8f82930078df)]:
  - @emseepea/server@0.23.0

## 0.21.6

### Patch Changes

- [`b243edd`](https://github.com/emseepea/emseepea/commit/b243edd94ae68c1151f44f524164b30bf7401c64) Thanks [@tompahoward](https://github.com/tompahoward)! - Upgrade the MCP client to 2.2.0 to address GHSA-6qxp-vccf-f47h. Update generated starters to use the patched testing package and client while retaining the existing server SDK and runtime behavior.

## 0.21.5

### Patch Changes

- [`cc7c4a8`](https://github.com/emseepea/emseepea/commit/cc7c4a87ae5c64e738e3744c0504eb1bb498876f) Thanks [@tompahoward](https://github.com/tompahoward)! - Verify the URI, MIME type, decoded bytes, and SHA-256 integrity of embedded resources returned by MCP tools.

## 0.21.3

### Minor Changes

- [`6e56c6f`](https://github.com/emseepea/emseepea/commit/6e56c6f6b78c23b2b416317de44cdc7d1db85c9e) Thanks [@tompahoward](https://github.com/tompahoward)! - Add provider-native Codex CLI semantic conversations, resumable follow-ups, fresh conversations against saved application state, and bounded Codex provenance and failure evidence.

- [`bb6bcdc`](https://github.com/emseepea/emseepea/commit/bb6bcdc64b5d3d8d34c80f0bca32e595a84e4ac7) Thanks [@tompahoward](https://github.com/tompahoward)! - Add bounded MCP CLI journey qualification for OAuth metadata, catalogues, templates, reads, original bytes, resource links, progress, cancellation, and access denial without claiming native ChatGPT evidence.

## 0.20.5

### Patch Changes

- Updated dependencies [[`632f71b`](https://github.com/emseepea/emseepea/commit/632f71b2c3d0d80fe0def2a0642f680c2d520c84)]:
  - @emseepea/server@0.22.1

## 0.20.3

### Patch Changes

- Updated dependencies [[`68ee96c`](https://github.com/emseepea/emseepea/commit/68ee96c9a6807c14e2c4c53f934fd36c070ac038)]:
  - @emseepea/server@0.21.1

## 0.20.2

### Patch Changes

- Updated dependencies [[`97cbec5`](https://github.com/emseepea/emseepea/commit/97cbec5aef7e56f1bc63a21a1a0eae9d3e96216f)]:
  - @emseepea/server@0.21.0

## 0.20.1

### Patch Changes

- Updated dependencies [[`77a924e`](https://github.com/emseepea/emseepea/commit/77a924ed632181d8ea02a282c077ac40c03b129e)]:
  - @emseepea/server@0.20.0

## 0.20.0

### Minor Changes

- [`6ed1007`](https://github.com/emseepea/emseepea/commit/6ed1007f4aa341e185f38f5b30277625ffced954) Thanks [@tompahoward](https://github.com/tompahoward)! - Semantic conversation testing adds scripted native form-confirmation responses and evidence with configured credentials redacted.

## 0.17.1

### Patch Changes

- Updated dependencies [[`8b62897`](https://github.com/emseepea/emseepea/commit/8b62897a5a6130cfeda56ffb991ea3c6877191c5)]:
  - @emseepea/server@0.19.1

## 0.17.0

### Minor Changes

- [`a135961`](https://github.com/emseepea/emseepea/commit/a135961743d22fd3d1617f64b911c9e7f93bd7d9) Thanks [@tompahoward](https://github.com/tompahoward)! - Assign fresh versions to the pending package set. An abandoned release attempt
  published some earlier versions from different commits, so new versions are
  needed for one checked release.

### Patch Changes

- [`a2d23fa`](https://github.com/emseepea/emseepea/commit/a2d23faf9cd970ea05263576680e9e57ad363fbd) Thanks [@tompahoward](https://github.com/tompahoward)! - Run independent tests of answer meaning at the same time while keeping each test's evaluations sequential. Saved evidence remains complete and in its original order.
- Updated dependencies [[`9c97cac`](https://github.com/emseepea/emseepea/commit/9c97cac02b4bf88fdabb2fbb3fbfb1bc69f2b6f7), [`a135961`](https://github.com/emseepea/emseepea/commit/a135961743d22fd3d1617f64b911c9e7f93bd7d9)]:
  - @emseepea/server@0.19.0

## 0.16.5

### Patch Changes

- [`79c7097`](https://github.com/emseepea/emseepea/commit/79c7097cad441701c9d49fbf356a3e74eb2c85ed) Thanks [@tompahoward](https://github.com/tompahoward)! - Package READMEs now identify Em See Pea as beta and link to its breaking-change, security-fix, and support limits. The root README and website now distinguish verified MCP 2026-07-28 Streamable HTTP coverage and a five-revision compatibility subset from optional gaps. They also separate supported Node.js versions from versions exercised in continuous integration. Runtime behaviour is unchanged.
- Updated dependencies [[`79c7097`](https://github.com/emseepea/emseepea/commit/79c7097cad441701c9d49fbf356a3e74eb2c85ed)]:
  - @emseepea/server@0.18.1

## 0.16.4

### Patch Changes

- Updated dependencies [[`6a6abdd`](https://github.com/emseepea/emseepea/commit/6a6abddabe158c406c82a0fef6edd7147a4b99e2), [`bb39bfa`](https://github.com/emseepea/emseepea/commit/bb39bfa6b0a350468472f8956a2cd44711cab754)]:
  - @emseepea/server@0.18.0

## 0.16.2

### Patch Changes

- Updated dependencies [[`ed936ec`](https://github.com/emseepea/emseepea/commit/ed936ec494c9c5e5f70f9ee7677b886dcc2354f7)]:
  - @emseepea/server@0.16.0

## 0.16.1

### Patch Changes

- Updated dependencies [[`0b6b5ae`](https://github.com/emseepea/emseepea/commit/0b6b5ae5e58d39ff2fe2edc14b01571677f382b6)]:
  - @emseepea/server@0.15.0

## 0.16.0

### Minor Changes

- [`6af8aca`](https://github.com/emseepea/emseepea/commit/6af8aca9c33f54753c31c31c6170f0c3afb82383) Thanks [@tompahoward](https://github.com/tompahoward)! - Add an opt-in `check` policy module to `emseepea-contract` for application-owned legacy baseline migration, normalization, and comparison. The CLI keeps discovery, extraction, redaction, diagnostics, and exit codes, while existing checks without a policy keep their current behavior.

  Release every affected public initializer package together with the generated `@emseepea/testing` package it uses for development. This ensures that all affected packages are included in the release and can be verified.

## 0.15.0

### Minor Changes

- [`36444b4`](https://github.com/emseepea/emseepea/commit/36444b4eca8554ecb56033676e980f317500a01d) Thanks [@tompahoward](https://github.com/tompahoward)! - Add the `emseepea-contract` command for explicit application factories or MCP URLs. Capture a version-labelled baseline or check every baseline in a directory with the existing compatibility API. Bearer tokens stay out of command arguments, output, and baseline files. Compatibility failures and command errors use different exit statuses.

## 0.14.1

### Patch Changes

- Updated dependencies [[`9eed174`](https://github.com/emseepea/emseepea/commit/9eed174d916de6280eae9f5f52467fb7d6a18769)]:
  - @emseepea/server@0.14.0

## 0.14.0

### Minor Changes

- [`ae20176`](https://github.com/emseepea/emseepea/commit/ae201764d723949ee66e6f3c11860651c726d731) Thanks [@tompahoward](https://github.com/tompahoward)! - Add a browser-ready MCP Apps development host that reuses the deterministic
  host simulator protocol. It loads a compiled widget with application-owned
  fixtures and supports URL controls for theme, width, reduced motion, and
  successful or rejected action messages. This development host proves only the
  browser lifecycle that you run; it does not prove ChatGPT, Claude, or other
  public-host compatibility.

## 0.13.1

### Patch Changes

- Updated dependencies [[`12f06ce`](https://github.com/emseepea/emseepea/commit/12f06ce22fc320e9008ff67434eb72119c84c72b)]:
  - @emseepea/server@0.13.0

## 0.13.0

### Minor Changes

- [`9214959`](https://github.com/emseepea/emseepea/commit/9214959269de548f39c9de4d35aa2212ab3ec17a) Thanks [@tompahoward](https://github.com/tompahoward)! - Add reusable WCAG contrast-ratio and assertion helpers so applications can test
  their own opaque sRGB color pairs without reimplementing the WCAG luminance and
  contrast calculations. This release also aligns the embedded
  `@emseepea/testing` dependency in all 11 initializers.

## 0.12.0

### Minor Changes

- [`6d47e72`](https://github.com/emseepea/emseepea/commit/6d47e72ce797e12b2348268a63f00d8753d2980d) Thanks [@tompahoward](https://github.com/tompahoward)! - Add deterministic published MCP contract baselines and direction-aware compatibility checks for tools, schemas, resources, UI metadata, MIME types, and Content Security Policy. Keep the initializers' embedded testing dependency aligned with this release.

## 0.11.4

### Patch Changes

- Updated dependencies [[`4d2c4c5`](https://github.com/emseepea/emseepea/commit/4d2c4c5e2df1c7bf626f704b6fe2a0d7cfd92174)]:
  - @emseepea/server@0.12.1

## 0.11.3

### Patch Changes

- Updated dependencies [[`2e1258e`](https://github.com/emseepea/emseepea/commit/2e1258ea3eb04bd2b7cbf048e8056654f065a797)]:
  - @emseepea/server@0.12.0

## 0.11.2

### Patch Changes

- Updated dependencies [[`5a65ff8`](https://github.com/emseepea/emseepea/commit/5a65ff82d5e06f798cc063a59f3eff310f2f1d66)]:
  - @emseepea/server@0.11.2

## 0.11.1

### Patch Changes

- Updated dependencies [[`aba65fa`](https://github.com/emseepea/emseepea/commit/aba65faf63b00b62ab4503fdeecc42120be88667)]:
  - @emseepea/server@0.11.1

## 0.11.0

### Minor Changes

- [`f6dd0b4`](https://github.com/emseepea/emseepea/commit/f6dd0b453bca199a8b9fc0513ff5bd7bf73e23b0) Thanks [@tompahoward](https://github.com/tompahoward)! - Add public idempotent cleanup to running test servers and allow both server starters to run without a test-runner context, while keeping automatic after-hook cleanup.

## 0.10.0

### Minor Changes

- [`aefcb59`](https://github.com/emseepea/emseepea/commit/aefcb5957d8460735a97811a12fe814dcf4ff69e) Thanks [@tompahoward](https://github.com/tompahoward)! - Add a deterministic, framework-neutral MCP Apps host simulator for testing initialization, tool results, host context, messages, cancellation, teardown, and untrusted input through the existing controller boundary.

## 0.9.14

### Patch Changes

- Updated dependencies [[`cb69374`](https://github.com/emseepea/emseepea/commit/cb693744387d52d31c463c939094282efb216c6c)]:
  - @emseepea/server@0.11.0

## 0.9.13

### Patch Changes

- Updated dependencies [[`34bd2b3`](https://github.com/emseepea/emseepea/commit/34bd2b3ca147cd359bc22ac06aa8a78f9044d69c)]:
  - @emseepea/server@0.10.3

## 0.9.12

### Patch Changes

- [`14c8f27`](https://github.com/emseepea/emseepea/commit/14c8f276e746f2e4d82785086f713e04ac158106) Thanks [@tompahoward](https://github.com/tompahoward)! - Let `startEmseepea` and `startMcpServer` select any protocol revision supported by the server while keeping MCP `2026-07-28` as the default.
- Updated dependencies [[`2c97dfb`](https://github.com/emseepea/emseepea/commit/2c97dfbb4cb0dd422675ea77fbe40ba35cbf2e54)]:
  - @emseepea/server@0.10.2

## 0.9.11

### Patch Changes

- Updated dependencies [[`60e987a`](https://github.com/emseepea/emseepea/commit/60e987aec3796f248f29760e2a7eac0a4984564a)]:
  - @emseepea/server@0.10.1

## 0.9.10

### Patch Changes

- [`c24cf39`](https://github.com/emseepea/emseepea/commit/c24cf391b4214a36a276655c032e67a5ae88f950) Thanks [@tompahoward](https://github.com/tompahoward)! - Report expired Claude authentication as an authentication failure instead of a generic missing answer. Keep provider error text out of saved semantic evidence.

## 0.9.9

### Patch Changes

- Updated dependencies [[`89f450d`](https://github.com/emseepea/emseepea/commit/89f450dfb1daf662dcd1ae4c4ec0bf7619dfe24b)]:
  - @emseepea/server@0.10.0

## 0.9.8

### Patch Changes

- Updated dependencies [[`7454904`](https://github.com/emseepea/emseepea/commit/7454904f4561a966ac72063f4a9ce2eda2c37578)]:
  - @emseepea/server@0.9.1

## 0.9.7

### Patch Changes

- Updated dependencies [[`02fe020`](https://github.com/emseepea/emseepea/commit/02fe0209e7a934415d46681678497dfd993f72ec)]:
  - @emseepea/server@0.9.0

## 0.9.6

### Patch Changes

- Updated dependencies [[`7843b73`](https://github.com/emseepea/emseepea/commit/7843b73e816bd8cdb2963f71ba77a877fd98b693)]:
  - @emseepea/server@0.8.1

## 0.9.5

### Patch Changes

- Updated dependencies [[`c77d852`](https://github.com/emseepea/emseepea/commit/c77d852e729f3d809f87f8d0f4dd83774be915b0)]:
  - @emseepea/server@0.8.0

## 0.9.4

### Patch Changes

- Updated dependencies [[`b656c8e`](https://github.com/emseepea/emseepea/commit/b656c8e86fa39a7b3dae53702eba36a582831cc7)]:
  - @emseepea/server@0.7.0

## 0.9.3

### Patch Changes

- [`da97d77`](https://github.com/emseepea/emseepea/commit/da97d777f4bfe7081c04ccf593568733d010a7b0) Thanks [@tompahoward](https://github.com/tompahoward)! - Keep the user's original request primary after feedback is submitted. The
  feedback result now reminds the AI to finish that request and disclose the
  specific observation, while routine successful tool use is explicitly excluded
  from feedback.

## 0.9.2

### Patch Changes

- Updated dependencies [[`3dd98aa`](https://github.com/emseepea/emseepea/commit/3dd98aaa73b0b7e1385e8abd758657a6f5e11f4c)]:
  - @emseepea/server@0.6.1

## 0.9.1

### Patch Changes

- Updated dependencies [[`69d5dad`](https://github.com/emseepea/emseepea/commit/69d5dada9cafc9b11e3f16dbd4c1bef6b9adba9f)]:
  - @emseepea/server@0.6.0

## 0.9.0

### Minor Changes

- [`8925636`](https://github.com/emseepea/emseepea/commit/8925636bd8ca24cab7c22c73ec89d9de3e5ed17f) Thanks [@tompahoward](https://github.com/tompahoward)! - Allow successful semantic checks to accept one optional positive feedback call
  after their exact primary tool calls. Also prove that the feedback call
  succeeded and was openly described.

## 0.8.0

### Minor Changes

- [`1518f94`](https://github.com/emseepea/emseepea/commit/1518f9409d76b0306fd745190323798d7ade2af2) Thanks [@tompahoward](https://github.com/tompahoward)! - Allow deliberately unsuccessful semantic journeys to accept either no tool
  call or one named feedback call, while still rejecting unrelated or duplicate
  calls. Keep successful starter journeys strict about negative feedback.

## 0.7.0

### Minor Changes

- [`55d7853`](https://github.com/emseepea/emseepea/commit/55d785354ffd1081e44b5803033bc6cfb7ba7add) Thanks [@tompahoward](https://github.com/tompahoward)! - Add optional detailed feedback submissions, protected append-only support
  conversations, PostgreSQL and Firestore storage, GitHub Issues and Zendesk HTTP
  adapters, authenticated provider event ingestion, and typed application hooks.

  Allow every server factory to compose optional tools through `additionalTools`.
  Add a semantic assertion that successful application journeys did not record
  negative feedback, and run it against the real feedback tool in every starter.

### Patch Changes

- Updated dependencies [[`55d7853`](https://github.com/emseepea/emseepea/commit/55d785354ffd1081e44b5803033bc6cfb7ba7add)]:
  - @emseepea/server@0.5.0

## 0.6.1

### Patch Changes

- [`9cde41d`](https://github.com/emseepea/emseepea/commit/9cde41d1fb5586ab98706b9c65c2dfc51cffd13f) Thanks [@tompahoward](https://github.com/tompahoward)! - Keep permission-hidden empty catalogues out of native model evaluation clients.

## 0.6.0

### Minor Changes

- [`aad5a79`](https://github.com/emseepea/emseepea/commit/aad5a7963ae6108918f8b98742b882524a205d3a) Thanks [@tompahoward](https://github.com/tompahoward)! - Add typed authentication, permission-shaped discovery, and framework-redacted
  observability adapters. Every initializer now demonstrates open and protected
  composition from the same app factory. Retire the redundant sign-in initializer.

### Patch Changes

- Updated dependencies [[`aad5a79`](https://github.com/emseepea/emseepea/commit/aad5a7963ae6108918f8b98742b882524a205d3a)]:
  - @emseepea/server@0.4.0

## 0.5.3

### Patch Changes

- [`3e655bb`](https://github.com/emseepea/emseepea/commit/3e655bb9095e67a4b40381b35cc12122a706d885) Thanks [@tompahoward](https://github.com/tompahoward)! - Add initializer packages for schema-generated PostgreSQL integration, MongoDB
  collections with and without database validation, and contract-validated SOAP
  services.

  Isolate stateful semantic-test server environments per answer trial and expose
  captured server output for credential-safe integration assertions.

## 0.5.2

### Patch Changes

- [`b4104e8`](https://github.com/emseepea/emseepea/commit/b4104e80ca75bd851641a146695c501f0f9865bd) Thanks [@tompahoward](https://github.com/tompahoward)! - Identify the failed answer trial and retain its safe provider failure category.

## 0.5.1

### Patch Changes

- [`eca6a29`](https://github.com/emseepea/emseepea/commit/eca6a29bb2c4b33ab8276c0ccdf64407ca1273b5) Thanks [@tompahoward](https://github.com/tompahoward)! - Record a useful, credential-safe cause when a semantic judge invocation fails.

## 0.5.0

### Minor Changes

- [`0df0141`](https://github.com/emseepea/emseepea/commit/0df01416f3b16cf8d3aa7ce43f3cf1bc515ccaf8) Thanks [@tompahoward](https://github.com/tompahoward)! - Make semantic test failures directly diagnosable from their saved evidence.
  Reports now retain synthetic test conversations, advertised MCP tool exchanges,
  expectations, and every judge reason while continuing to exclude provider and
  harness credentials, provider events, transport configuration, environment
  values, and stderr. Secrets inside test content are not detected or redacted.

## 0.4.0

### Minor Changes

- [`6a0058f`](https://github.com/emseepea/emseepea/commit/6a0058f85746a4ee4cc5e7783da6b82cba2ea326) Thanks [@tompahoward](https://github.com/tompahoward)! - Run semantic conversations through the provider's native MCP client. User
  messages now reach the model unchanged, tool assertions come from native tool
  events, and the removed `prepare()` API can no longer inject harness-created
  context. The testing API and guide explain the evidence boundary.

## 0.3.0

### Minor Changes

- [`aa69cba`](https://github.com/emseepea/emseepea/commit/aa69cbaacbeaa9f7cf92b1f2b4d9bbb63b68f8df) Thanks [@tompahoward](https://github.com/tompahoward)! - Replace configuration-object semantic tests with readable, multi-turn
  conversation tests. Assert exact tool calls, literal response content, and
  model-judged response meaning with focused helpers built on Node assertions and
  the existing isolated Em See Pea judge.

## 0.2.2

### Patch Changes

- [`8ed59f9`](https://github.com/emseepea/emseepea/commit/8ed59f945e62544a034b8a88b88f8ceed08cb234) Thanks [@tompahoward](https://github.com/tompahoward)! - Rename each example directory to match its initializer command and package name,
  use one garden pea theme throughout, and publish every public package on npm's
  default `latest` channel. Update links, documentation, tests, scripts, and
  generated projects to match.

## 0.2.1

### Patch Changes

- [#22](https://github.com/emseepea/emseepea/pull/22) [`247a375`](https://github.com/emseepea/emseepea/commit/247a375696519f69979442857efcf23e775bef75) Thanks [@tompahoward](https://github.com/tompahoward)! - Point package source, documentation, and issue links at the Em See Pea GitHub organisation.

## 0.2.0

### Minor Changes

- [#19](https://github.com/windyroad/emseepea/pull/19) [`f614fb6`](https://github.com/windyroad/emseepea/commit/f614fb6304b670a2b792c71169fabba1a982ace1) Thanks [@tompahoward](https://github.com/tompahoward)! - Add `toolSelectionTest` so semantic checks can verify that a model selects the
  expected advertised MCP tools before it interprets their results.

## 0.1.0

### Minor Changes

- [#13](https://github.com/windyroad/emseepea/pull/13) [`a53f874`](https://github.com/windyroad/emseepea/commit/a53f8748bf5c8e8751e54c061c61eab6b8d19d46) Thanks [@tompahoward](https://github.com/tompahoward)! - Write AI understanding tests in JavaScript instead of YAML. Tests can use setup
  hooks, several MCP calls, generated cases, and custom assertions.

  Move cases into an `eval/` directory and run `emseepea-test eval`. Ordinary
  tests stay in `test/`. The runner finds nested test files automatically.

  YAML cases are no longer supported. Use `semanticTest` from
  `@emseepea/testing/semantic` to migrate them. Each case still requires three
  fresh answers and nine independent judgments. Promptfoo is no longer a
  dependency.

## 0.0.2

### Patch Changes

- [`d2722a1`](https://github.com/windyroad/emseepea/commit/d2722a173174ddeb11b3d17e26bd7ce8843c8ce5) Thanks [@tompahoward](https://github.com/tompahoward)! - Fix both public packages so they include the files needed to run them. Version
  0.0.1 omitted those files and should not be used.

## 0.0.1

### Patch Changes

- [`99eacdb`](https://github.com/windyroad/emseepea/commit/99eacdb00d2af5c8ed3191501d300a2f3d0c45ac) Thanks [@tompahoward](https://github.com/tompahoward)! - Add the public testing package and example-owned quality checks. Examples now
  carry their own deterministic tests, lint command, and semantic eval file.
