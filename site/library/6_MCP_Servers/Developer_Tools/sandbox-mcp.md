---
title: "🔌 sandbox-mcp (Windows Sandbox)"
description: "Boots a fresh, disposable Windows 11 machine through Windows Sandbox so an agent can deploy an app, drive its UI, collect evidence and throw the machine away."
tags: ["mcp-server", "developer-tools", "windows", "testing", "sandbox", "community"]
server:
  repo: shanselman/sandbox-mcp
  license: "MIT"
  maintainer: "Scott Hanselman (community)"
  transport: "stdio"
  checked: 2026-12-18
---

# sandbox-mcp MCP server

Boots a fresh, disposable Windows 11 machine through Windows Sandbox so an agent can deploy an app, drive its UI, collect evidence and throw the machine away.

| | |
|:---|:---|
| **Source** | [shanselman/sandbox-mcp](https://github.com/shanselman/sandbox-mcp) |
| **Maintainer** | Scott Hanselman (community) |
| **Licence** | MIT |
| **Transport** | stdio |
| **Auth** | None |
| **Needs** | Windows 11 Pro, Enterprise or Education with the Windows Sandbox feature on; the release ZIP bundles Node.js |

## Install

Download the ZIP from the [latest release](https://github.com/shanselman/sandbox-mcp/releases) and extract it. Turn on Windows Sandbox from an admin PowerShell, restart, open Windows Sandbox once from the Start menu, then check:

```powershell
Enable-WindowsOptionalFeature -Online -FeatureName Containers-DisposableClientVM -All
.\sbx.cmd doctor
```

**Any MCP client** (`mcpServers` config, e.g. Claude Desktop; use the full paths of your extracted folder)

```json
{
  "mcpServers": {
    "windows-sandbox": {
      "command": "C:\\Users\\you\\Downloads\\sandbox-mcp\\node.exe",
      "args": ["C:\\Users\\you\\Downloads\\sandbox-mcp\\src\\server.js"]
    }
  }
}
```

The `sbx` CLI works on its own, and MCP is an optional adapter over the same engine. The Bun ZIP uses `sbx.exe` with `["mcp"]` instead.

## What it can do

- `sandbox_run`: boot, deploy, launch, observe, collect evidence, destroy and report in one call
- Drive the desktop through UI Automation (`sandbox_ui_tree`, `sandbox_ui_action`) and take screenshots or recordings
- Diagnose missing dependencies and test installers by snapshotting before and after (`sandbox_install_test`)
- Choose guest networking: on, firewall or off

## Notes

The guest runs on its own kernel behind the hypervisor and is deleted afterwards; only shared output folders (reports, screenshots, logs under `%LOCALAPPDATA%\sandbox-mcp\runs`) stay on the host. Runtime installs happen only when explicitly requested. `sandbox_detonate` is for opening untrusted files; keep networking off for those. The server writes logs to stderr, never stdout.

_Install lines read from the server's README on 2026-12-18. The Monthly Upkeep re-checks every card._
