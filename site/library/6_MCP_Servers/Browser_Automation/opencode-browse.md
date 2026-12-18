---
title: "🔌 OpenCode Browse"
description: "Lets an agent work in your real browser, with your tabs, logins and extensions, and hands a tab back to you for a login, 2FA prompt or payment."
tags: ["mcp-server", "browser-automation", "opencode", "browser", "chromium-extension", "official"]
server:
  repo: anomalyco/browse
  license: "MIT"
  maintainer: "OpenCode / Anomaly (official)"
  transport: "stdio"
  checked: 2026-12-18
---

# OpenCode Browse MCP server

Lets an agent work in your real browser, with your tabs, logins and extensions, and hands a tab back to you for a login, 2FA prompt or payment.

| | |
|:---|:---|
| **Source** | [anomalyco/browse](https://github.com/anomalyco/browse) |
| **Maintainer** | OpenCode / Anomaly (official) |
| **Licence** | MIT |
| **Transport** | stdio |
| **Auth** | None; the browser extension is paired once with a one-time code |
| **Needs** | A Chromium browser (Chrome, Edge, Brave, Arc and others) with the browse extension, or Firefox (beta); Node.js 22+ for the npm launcher |

## Install

**Claude Code** (installs the `browse` binary, adds the MCP entry to Claude Code and pairs the extension)

```bash
curl -fsSL https://opencode.ai/browse/install | bash
browse install -a claude
```

On Windows, the README's installer is `irm https://opencode.ai/browse/install.ps1 | iex` in PowerShell. `npx @opencode/browse install` also works.

**Any MCP client** (`mcpServers` config; `browse install --agent none` prints this entry with your path)

```json
{
  "mcpServers": {
    "browse": {
      "command": "/home/you/.local/bin/browse",
      "args": ["mcp"]
    }
  }
}
```

## What it can do

- Open tabs in the background, in tab groups out of your way, then read pages, click and type
- Take screenshots, capture network traffic and record tabs
- Hand a tab back to you at a login, 2FA prompt or payment, and carry on after you click **Continue**
- Limit an agent to the sites you allow

## Notes

The agent acts with your signed-in sessions, so anything it can reach in the browser is reachable as you. Use the site allowlist, and read the README's security section: its `execute` tool runs sandboxed scripts and is documented as "not a boundary". Cookie clearing, closing the browser and permission changes are refused. Restart an already-running agent after install so it loads the server.

_Install lines read from the server's README on 2026-12-18. The Monthly Upkeep re-checks every card._
