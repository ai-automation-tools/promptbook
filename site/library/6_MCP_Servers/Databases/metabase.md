---
title: "🔌 Metabase"
description: "The MCP server built into Metabase, so an agent can search, query and create content through your semantic layer with your own permissions."
tags: ["mcp-server", "databases", "metabase", "analytics", "business-intelligence", "official"]
server:
  repo: metabase/metabase
  license: "AGPL-3.0"
  maintainer: "Metabase (official)"
  transport: "HTTP (remote)"
  checked: 2027-01-01
---

# Metabase MCP server

The MCP server built into Metabase, so an agent can search, query and create content through your semantic layer with your own permissions.

| | |
|:---|:---|
| **Source** | [metabase/metabase](https://github.com/metabase/metabase) |
| **Maintainer** | Metabase (official) |
| **Licence** | AGPL-3.0 |
| **Transport** | HTTP (remote) |
| **Auth** | OAuth 2.0 through Metabase's own server |
| **Needs** | A Metabase instance with the MCP server and AI features on (on by default) |

## Install

**Claude Code**, then run `/mcp` and authenticate

```bash
claude mcp add --transport http metabase https://{your-metabase-url}/api/metabase-mcp
```

**Any MCP client, remote**

```json
{
  "mcpServers": {
    "metabase": {
      "url": "https://{your-metabase-url}/api/metabase-mcp"
    }
  }
}
```

## What it can do

- Search and browse Metabase content and data structure
- Run queries, and raw SQL where your permissions allow it
- Create, edit and trash Metabase content
- Create alerts and subscriptions that email or Slack results

## Notes

Every call runs with the signed-in person's Metabase permissions. The consent page lists scopes; leave out `agent:sql:run`, `agent:content:write` and `agent:delivery:write` if your client lets you and you only need to read. Per-group tool access needs a Pro or Enterprise plan. Code outside the repo's `enterprise/` directory is AGPL; that directory is under Metabase's commercial licence.

_Install lines read from [Metabase's MCP docs](https://www.metabase.com/docs/latest/ai/mcp) on 2027-01-01. The Monthly Upkeep re-checks every card._
