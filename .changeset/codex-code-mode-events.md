---
"@emseepea/testing": patch
---

Codex semantic tests now recognize paired Code Mode `exec` events in conversations with advertised tools. The runner checks each nested MCP call against the test server's tools and still rejects shell commands.
