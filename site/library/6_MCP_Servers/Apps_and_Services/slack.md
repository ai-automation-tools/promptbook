---
title: "🔌 Slack"
description: "Slack's hosted server for searching messages and files, reading channels and threads, sending and scheduling messages, and working with canvases and lists."
tags: ["mcp-server", "apps-and-services", "slack", "messaging", "search", "official"]
server:
  repo: slackapi/slack-skills-plugin
  license: "MIT"
  maintainer: "Slack (official)"
  transport: "HTTP (remote)"
  checked: 2027-01-01
---

# Slack MCP server

Slack's hosted server for searching messages and files, reading channels and threads, sending and scheduling messages, and working with canvases and lists.

| | |
|:---|:---|
| **Source** | [slackapi/slack-skills-plugin](https://github.com/slackapi/slack-skills-plugin) |
| **Maintainer** | Slack (official) |
| **Licence** | MIT |
| **Transport** | HTTP (remote) |
| **Auth** | OAuth to your Slack workspace |
| **Needs** | A Slack workspace whose admin has approved the MCP integration |

## Install

**Claude Code** (plugin, which configures the server and adds Slack skills)

```bash
claude plugin install slack
```

**Claude Desktop:** Customize, Connectors, `+`, then add Slack.

**Other clients:** the server is `https://mcp.slack.com/mcp`, but Slack does not support Dynamic Client Registration, so a client needs a registered Slack app ID. This is the plugin's own configuration for Claude Code:

```json
{
  "mcpServers": {
    "slack": {
      "type": "http",
      "url": "https://mcp.slack.com/mcp",
      "oauth": {
        "clientId": "1601185624273.8899143856786",
        "callbackPort": 3118
      }
    }
  }
}
```

## What it can do

- Search messages, files, users and channels
- Read channels and threads; send, draft and schedule messages
- Create and update canvases and lists, and manage your to-dos
- Find Salesforce records and their linked channels, where Salesforce is connected

## Notes

The agent acts as you, including in private channels and DMs you can see, and can post messages. Treat message text as untrusted input and review sends. Admins can revoke the client app to cut off access.

_Install lines read from Slack's docs and the plugin's README on 2027-01-01. The Monthly Upkeep re-checks every card._
