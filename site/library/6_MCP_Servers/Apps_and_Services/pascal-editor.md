---
title: "🔌 Pascal Editor"
description: "Lets an agent read, edit, validate and save 3D building models in the open-source Pascal architecture editor."
tags: ["mcp-server", "apps-and-services", "pascal", "architecture", "3d", "official"]
server:
  repo: pascalorg/editor
  license: "MIT"
  maintainer: "Pascal (official)"
  transport: "stdio, HTTP (remote)"
  checked: 2026-12-27
---

# Pascal Editor MCP server

Lets an agent read, edit, validate and save 3D building models in the open-source Pascal architecture editor.

| | |
|:---|:---|
| **Source** | [pascalorg/editor](https://github.com/pascalorg/editor) |
| **Maintainer** | Pascal (official) |
| **Licence** | MIT |
| **Transport** | stdio, HTTP (remote) |
| **Auth** | None for the local service; browser OAuth or an API key for the hosted workspace |
| **Needs** | Node.js 22.23.4+ (22.x), 24.22.1+ (24.x) or 26.12.1+; a Pascal account only for hosted projects |

## Install

**Claude Code** (local, no account)

```bash
npm install --global @pascal-app/cli
pascal mcp setup claude
```

**Any MCP client** (`mcpServers` config)

```json
{
  "mcpServers": {
    "pascal": {
      "command": "pascal",
      "args": ["mcp", "connect"]
    }
  }
}
```

For a hosted workspace, point a Streamable HTTP client at `https://editor.pascal.app/api/mcp` with an `Authorization: Bearer <api key>` header.

## What it can do

- Inspect and edit building scenes: levels, walls, slabs, roofs, openings, rooms and furniture
- Validate and save scenes
- Keep projects on your machine, or work in a hosted Pascal workspace

## Notes

Use one active agent client per local service: the local HTTP runtime shares scene state between clients. Some hosted operations, such as Architect runs, use Pascal credits.

_Install lines read from the server's README on 2026-12-27. The Monthly Upkeep re-checks every card._
