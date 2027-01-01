---
title: "🔌 Datasette"
description: "A plugin that gives any Datasette instance an MCP endpoint, so an agent can list databases, read schemas and run read-only SQL."
tags: ["mcp-server", "databases", "datasette", "sqlite", "sql", "official"]
server:
  repo: datasette/datasette-mcp
  license: "Apache-2.0"
  maintainer: "Datasette (official)"
  transport: "HTTP"
  checked: 2027-01-01
---

# Datasette MCP server

A plugin that gives any Datasette instance an MCP endpoint, so an agent can list databases, read schemas and run read-only SQL.

| | |
|:---|:---|
| **Source** | [datasette/datasette-mcp](https://github.com/datasette/datasette-mcp) |
| **Maintainer** | Datasette (official) |
| **Licence** | Apache-2.0 |
| **Transport** | HTTP |
| **Auth** | Datasette permissions for the current actor |
| **Needs** | A Datasette instance |

## Install

**Install the plugin** in the same environment as Datasette, then start Datasette as usual

```bash
datasette install datasette-mcp
```

**Any MCP client** (Streamable HTTP)

```json
{
  "mcpServers": {
    "datasette": {
      "url": "http://localhost:8001/-/mcp"
    }
  }
}
```

## What it can do

- `list_databases`, `get_database_schema` and `execute_sql` (one read-only statement)
- Expose stored queries as tools with the `stored_queries` setting
- Other Datasette plugins can register more tools

## Notes

The default tools are read-only and follow Datasette's visibility and `execute-sql` permissions. Turning on `stored_queries` also exposes writable stored queries, annotated as destructive so clients can ask first.

_Install lines read from the server's README on 2027-01-01. The Monthly Upkeep re-checks every card._
