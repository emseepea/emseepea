# Current Release Readiness

Date: 2026-12-28

## Codex Code Mode and starter updates

Status: **PREPARED**. Publication is pending.

## Planned packages

- `@emseepea/testing@0.26.19`
- `@emseepea/create-mongodb-backed-server@0.1.40`
- `@emseepea/create-tool-server@0.1.40`

## Qualification

Codex can wrap a tool call in a pair of `exec` events. The runner recognizes
those pairs when the test server advertises tools. It checks the nested MCP
calls against the server and tool list. Shell execution, unknown tools,
incomplete pairs and failed calls without application results still fail.

All 143 testing package checks passed locally. Two synthetic conversations
also passed with Codex CLI 0.178.0. The read scenario recorded no application
calls. The four-turn contact scenario recorded 18 MCP calls across three
trials. Together the scenarios produced 45 passing judge verdicts.

New MongoDB starter projects use driver 7.10.0. All 10 MongoDB starter
tests passed locally. The updated lockfile passed `npm audit` with zero
known vulnerabilities.

The [previous release build](https://github.com/emseepea/emseepea/actions/runs/52281303766)
failed because the tool starter named a hidden tool in its instructions.
The starter now directs clients to the tools listed for their session.
A local regression test reproduced the conflict and passed after the fix.

Before promotion, check the source commit in the
[Quality workflow runs](https://github.com/emseepea/emseepea/actions/workflows/quality.yml)
and its candidate in the
[Release build workflow runs](https://github.com/emseepea/emseepea/actions/workflows/release.yml).
After publication, verify the registry version and the merge back to main.

## Local qualification

- Result: PASS
- Final result: within appetite, subject to the required exact-commit gates.
