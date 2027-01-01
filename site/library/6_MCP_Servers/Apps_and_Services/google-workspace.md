---
title: "🔌 Google Workspace"
description: "Google's hosted servers for Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks and contacts, one endpoint per product."
tags: ["mcp-server", "apps-and-services", "google", "gmail", "google-drive", "official"]
server:
  repo: google/mcp
  license: "Apache-2.0"
  maintainer: "Google (official)"
  transport: "HTTP (remote)"
  checked: 2027-01-01
---

# Google Workspace MCP server

Google's hosted servers for Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks and contacts, one endpoint per product.

| | |
|:---|:---|
| **Source** | [google/mcp](https://github.com/google/mcp) |
| **Maintainer** | Google (official) |
| **Licence** | Apache-2.0 |
| **Transport** | HTTP (remote) |
| **Auth** | OAuth with your own Google Cloud OAuth client (client ID and secret) |
| **Needs** | A Google account and a Google Cloud project |

## Install

**1. Create the OAuth client** with Google's [setup guide](https://developers.google.com/workspace/guides/configure-mcp-servers): the "Personal mode onboarding" page for your own account, or enable each MCP service and create a client by hand for a team.

**2. Claude (web or Desktop):** add a custom connector per product with the server URL and your client ID and secret. The authorised redirect URI is `https://claude.ai/api/mcp/auth_callback`.

**Server URLs** (add only the ones you need)

| Product | URL |
|:---|:---|
| Gmail | `https://gmailmcp.googleapis.com/mcp/v1` |
| Drive | `https://drivemcp.googleapis.com/mcp/v1` |
| Docs | `https://docsmcp.googleapis.com/mcp/v1` |
| Sheets | `https://sheetsmcp.googleapis.com/mcp/v1` |
| Slides | `https://slidesmcp.googleapis.com/mcp/v1` |
| Calendar | `https://calendarmcp.googleapis.com/mcp/v1` |
| Chat | `https://chatmcp.googleapis.com/mcp/v1` |
| Tasks | `https://tasksmcp.googleapis.com/mcp/v1` |
| People | `https://people.googleapis.com/mcp/v1` |

**Claude Code and other clients:** Google publishes an experimental [agent-run setup](https://developers.google.com/workspace/guides/workspace-mcp-agent-setup.md.txt) you can ask your coding agent to follow; its Claude Code steps are not verified end to end, and it does not cover Windows.

## What it can do

- Search and read Gmail threads, create drafts and manage labels
- Search, read and create Drive files
- Read and edit Docs, Sheets and Slides
- List and change calendar events, and search and send Chat messages

## Notes

The Gmail server drafts but does not send; sending, replying and forwarding need partner access. Servers act with your own permissions, and mail and documents can carry instructions aimed at the agent, so review writes. Google's Workspace API terms require AI agents to use these servers from 1 February 2027 ([write-up](https://techstackups.com/articles/google-workspace-ai-agents-mcp/)). The servers are hosted by Google; the repo is Google's index of its MCP servers.

_Install lines read from Google's Workspace docs on 2027-01-01. The Monthly Upkeep re-checks every card._
