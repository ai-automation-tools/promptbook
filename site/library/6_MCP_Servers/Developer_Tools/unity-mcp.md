---
title: "🔌 MCP for Unity"
description: "Connects an agent to the Unity Editor to create scenes and GameObjects, edit C# scripts, manage assets, run tests and build."
tags: ["mcp-server", "developer-tools", "unity", "game-development", "csharp", "community"]
server:
  repo: CoplayDev/unity-mcp
  license: "MIT"
  maintainer: "CoplayDev, sponsored by Aura (community; not affiliated with Unity Technologies)"
  transport: "stdio, HTTP"
  checked: 2026-12-27
---

# MCP for Unity MCP server

Connects an agent to the Unity Editor to create scenes and GameObjects, edit C# scripts, manage assets, run tests and build.

| | |
|:---|:---|
| **Source** | [CoplayDev/unity-mcp](https://github.com/CoplayDev/unity-mcp) |
| **Maintainer** | CoplayDev, sponsored by Aura (community; not affiliated with Unity Technologies) |
| **Licence** | MIT |
| **Transport** | stdio, HTTP |
| **Auth** | None for the local server |
| **Needs** | Unity 2021.3 LTS or newer, Python 3.10+ with uv, and git for the Git URL install |

## Install

**Unity** (**Window → Package Manager → + → Add package from git URL**)

```text
https://github.com/CoplayDev/unity-mcp.git?path=/MCPForUnity#main
```

**Claude Code** and other detected clients: open **Window → MCP for Unity → Configure All Detected Clients**.

**Any HTTP client** (`mcpServers` config)

```json
{
  "mcpServers": {
    "unityMCP": {
      "url": "http://localhost:8080/mcp"
    }
  }
}
```

**Stdio-only clients** (macOS / Linux; on Windows give the full path to `uvx.exe`)

```json
{
  "mcpServers": {
    "unityMCP": {
      "command": "uvx",
      "args": ["--from", "mcpforunityserver", "mcp-for-unity", "--transport", "stdio"]
    }
  }
}
```

## What it can do

- Create scenes and GameObjects and manage assets
- Edit C# scripts
- Run tests, profile and build
- Drive several Unity Editor instances from one session

## Notes

The agent can change scripts and assets in the open project, so work under version control. The server sends anonymous telemetry; set `DISABLE_TELEMETRY=true` to opt out.

_Install lines read from the server's README and install docs on 2026-12-27. The Monthly Upkeep re-checks every card._
