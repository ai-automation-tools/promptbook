---
title: "🔌 Fetch"
description: "Fetch a web page and hand it to the model as Markdown, in chunks it can page through."
tags: ["mcp-server", "reference", "web", "http"]
server:
  repo: modelcontextprotocol/servers
  path: src/fetch
  license: "Apache-2.0 / MIT"
  maintainer: "MCP project (reference server)"
  transport: "stdio"
  checked: 2026-12-27
---

# Fetch MCP server

Fetch a web page and hand it to the model as Markdown, in chunks it can page through.

## Install

**Claude Code**

```bash
claude mcp add fetch -- uvx mcp-server-fetch
```

**Any MCP client** (`mcpServers` config)

```json
{
  "mcpServers": {
    "fetch": {
      "command": "uvx",
      "args": [
        "mcp-server-fetch"
      ]
    }
  }
}
```

## What it can do

- Fetch a URL and convert the HTML to Markdown
- Read long pages in chunks with a start index
- Return raw content when asked

## Notes

By default it refuses private, loopback, link-local and other non-public addresses; `--allow-private-ips` turns that guard off. A request sent through a proxy is resolved by the proxy, so the guard cannot fully check it.

## Details

| | |
|:---|:---|
| **Source** | [modelcontextprotocol/servers/src/fetch](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch) |
| **Maintainer** | MCP project (reference server) |
| **Licence** | Apache-2.0 / MIT |
| **Transport** | stdio |
| **Auth** | None |
| **Needs** | uv (for uvx, which fetches a suitable Python), or pip with Python 3.11.5+ |

_Install lines read from the server's README on 2026-12-27. The Monthly Upkeep re-checks every card._
