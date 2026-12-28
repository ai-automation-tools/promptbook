---
title: "🔌 DroidPod"
description: "Turns a spare Android phone into a remote MCP server, so an agent can open native apps, read the screen and reply to notifications."
tags: ["mcp-server", "developer-tools", "android", "mobile", "tailscale", "community"]
server:
  repo: HyunSeob/droidpod
  license: "MIT"
  maintainer: "HyunSeob (community)"
  transport: "HTTP (remote)"
  checked: 2026-12-27
---

# DroidPod MCP server

Turns a spare Android phone into a remote MCP server, so an agent can open native apps, read the screen and reply to notifications.

| | |
|:---|:---|
| **Source** | [HyunSeob/droidpod](https://github.com/HyunSeob/droidpod) |
| **Maintainer** | HyunSeob (community) |
| **Licence** | MIT |
| **Transport** | HTTP (remote) |
| **Auth** | OAuth, approved with a six-digit pairing code shown on the phone |
| **Needs** | A spare Android 9+ phone and a Tailscale account; nothing runs on your computer |

## Install

**On the phone:** install the APK from [Releases](https://github.com/HyunSeob/droidpod/releases/latest), complete the in-app permission checks, sign in to Tailscale and wait for **Live**.

**Claude Code**

```bash
claude mcp add --transport http droidpod https://droidpod.<your-tailnet>.ts.net/mcp
```

**Any MCP client:** add the MCP URL shown in the app as a remote (Streamable HTTP) server with OAuth.

## What it can do

- Open apps, read the screen as text and take screenshots
- Read and reply to notifications
- Run web tasks in a managed browser and hand control back to you for sign-in

## Notes

A paired client gets full access to the phone and signed-in browser sites, so use a spare phone and list protected apps before pairing. Choose **Tailnet Only** unless a cloud client needs **Public Funnel**, which exposes the endpoint to the internet. On-screen text can mislead an agent.

_Install lines read from the server's setup guide on 2026-12-27. The Monthly Upkeep re-checks every card._
