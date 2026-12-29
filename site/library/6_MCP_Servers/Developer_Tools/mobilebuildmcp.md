---
title: "🔌 MobileBuildMCP"
description: "Sentry's server (formerly XcodeBuildMCP) that lets an agent build, test, run and debug iOS and macOS apps with Xcode."
tags: ["mcp-server", "developer-tools", "ios", "xcode", "macos", "official"]
server:
  repo: getsentry/MobileBuildMCP
  license: "MIT"
  maintainer: "Sentry (official)"
  transport: "stdio"
  checked: 2026-12-18
---

# MobileBuildMCP MCP server

Sentry's server (formerly XcodeBuildMCP) that lets an agent build, test, run and debug iOS and macOS apps with Xcode.

| | |
|:---|:---|
| **Source** | [getsentry/MobileBuildMCP](https://github.com/getsentry/MobileBuildMCP) |
| **Maintainer** | Sentry (official) |
| **Licence** | MIT |
| **Transport** | stdio |
| **Auth** | None |
| **Needs** | macOS 14.5+, Xcode 16+, Node.js 18+ (not needed with Homebrew) |

## Install

**Claude Code** (the README runs the server on demand with `npx -y mobilebuildmcp@latest mcp`)

```bash
claude mcp add mobilebuildmcp -- npx -y mobilebuildmcp@latest mcp
```

**Any MCP client** (`mcpServers` config)

```json
{
  "mcpServers": {
    "mobilebuildmcp": {
      "command": "npx",
      "args": ["-y", "mobilebuildmcp@latest", "mcp"]
    }
  }
}
```

**Global install** (gives you the `mobilebuildmcp` CLI as well)

```bash
brew tap getsentry/xcodebuildmcp
brew install mobilebuildmcp
# or: npm install -g mobilebuildmcp@latest
```

## What it can do

- Build and test for the simulator, including `--build-for-testing` products you can run later
- Run the same tools from a terminal CLI (`mobilebuildmcp simulator build ...`)
- Handle stateful work such as log capture and debugging through a per-workspace daemon
- Install two optional agent skills (`mobilebuildmcp init`) that prime an agent on the MCP tools or the CLI

## Notes

Device tools need code signing configured in Xcode. The server asks `xcodebuild` to skip Swift macro validation. It sends runtime error telemetry to Sentry only; the README links the opt-out. The project was renamed from XcodeBuildMCP, so older guides use the old package name.

_Install lines read from the server's README on 2026-12-18. The Monthly Upkeep re-checks every card._
