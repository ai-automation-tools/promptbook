---
title: "🔌 Auth0"
description: "Manage Auth0 applications, APIs, Actions and logs from an agent, with read-only and per-tool controls."
tags: ["mcp-server", "apps-and-services", "auth", "identity", "official"]
server:
  repo: auth0/auth0-mcp-server
  license: "MIT"
  maintainer: "Auth0 (official)"
  transport: "stdio"
  checked: 2026-12-04
---

# Auth0 MCP server

Manage Auth0 applications, APIs, Actions and logs from an agent, with read-only and per-tool controls.

## Install

**Claude Code**

```bash
npx @auth0/auth0-mcp-server init --client claude-code
```

Add `--read-only` to expose only read tools. The command signs you in through the browser and writes the Claude Code config for you.

**Any MCP client** (`mcpServers` config, after running `npx @auth0/auth0-mcp-server init` once)

```json
{
  "mcpServers": {
    "auth0": {
      "command": "npx",
      "args": ["-y", "@auth0/auth0-mcp-server", "run"],
      "capabilities": ["tools"],
      "env": {
        "DEBUG": "auth0-mcp"
      }
    }
  }
}
```

## What it can do

- List, create and update applications, resource servers (APIs) and client grants
- Create and deploy Actions
- Read tenant logs, for example failed logins
- Onboard a project with Auth0 through the `auth0_onboarding` tool

## Notes

The README marks the server as beta. It changes a live tenant, so start with `--read-only` or `--tools 'auth0_list_*,auth0_get_*'`; when both flags are given, read-only wins. Credentials sit in the system keychain and secrets such as `client_secret` are redacted in tool output.

## Details

| | |
|:---|:---|
| **Source** | [auth0/auth0-mcp-server](https://github.com/auth0/auth0-mcp-server) |
| **Maintainer** | Auth0 (official) |
| **Licence** | MIT |
| **Transport** | stdio |
| **Auth** | OAuth 2.0 device flow in the browser, tokens kept in the system keychain |
| **Needs** | Node.js 18+, an Auth0 account |

_Install lines read from the server's README on 2026-12-04. The Monthly Upkeep re-checks every card._
