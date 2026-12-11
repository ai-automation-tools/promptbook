---
title: "🔌 Pinecone"
description: "Pinecone's developer server for searching its docs and managing, upserting into and querying your indexes, so a coding agent can test retrieval while it builds."
tags: ["mcp-server", "databases", "pinecone", "vector-search", "rag", "official"]
server:
  repo: pinecone-io/pinecone-mcp
  license: "Apache-2.0"
  maintainer: "Pinecone (official)"
  transport: "stdio"
  checked: 2026-12-11
---

# Pinecone MCP server

Pinecone's developer server for searching its docs and managing, upserting into and querying your indexes, so a coding agent can test retrieval while it builds.

| | |
|:---|:---|
| **Source** | [pinecone-io/pinecone-mcp](https://github.com/pinecone-io/pinecone-mcp) |
| **Maintainer** | Pinecone (official) |
| **Licence** | Apache-2.0 |
| **Transport** | stdio |
| **Auth** | `PINECONE_API_KEY` in an env var (docs search works without one) |
| **Needs** | Node.js 22+, a Pinecone account for index tools |

## Install

**Claude Code**

```bash
claude mcp add pinecone --env PINECONE_API_KEY=<your pinecone api key> -- npx -y @pinecone-database/mcp
```

**Any MCP client** (`mcpServers` config)

```json
{
  "mcpServers": {
    "pinecone": {
      "command": "npx",
      "args": ["-y", "@pinecone-database/mcp"],
      "env": {
        "PINECONE_API_KEY": "<your pinecone api key>"
      }
    }
  }
}
```

## What it can do

- Search the Pinecone documentation (`search-docs`)
- List and describe indexes and their stats (`list-indexes`, `describe-index`, `describe-index-stats`)
- Create indexes and upsert documents or records (`create-document-index`, `upsert-documents`, `upsert-records`)
- Search by meaning or keywords, search across indexes and rerank (`search-document-index`, `search-records`, `cascading-search`, `rerank-documents`)

## Notes

Aimed at developers building on Pinecone with a coding assistant, not at end-user chat. Pinecone's separate Assistant MCP (`pinecone-io/assistant-mcp`) serves a knowledge base instead. The create and upsert tools write to your project, so use a key scoped to a dev project.

_Install lines read from the server's README on 2026-12-11. The Monthly Upkeep re-checks every card._
