---
title: "🕹️ T3 Code Guide: Drive Claude Code, Codex and More From Any Device"
tags: ["agent-guides", "t3-code", "orchestration", "coding-agent", "remote-access", "mobile"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-23
repo: pingdotgg/t3code
---

# T3 Code Guide

T3 Code is an open-source control plane for coding agents. It runs the agents already installed and
signed in on your machine (Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse
Code, fx and ACP agents) behind one desktop, web and phone interface. It does not resell tokens.

## Install

| Platform | Desktop app |
|:---|:---|
| macOS | `brew install --cask t3-code` |
| Windows | `winget install T3Tools.T3Code` or `scoop install extras/t3code` |
| Arch Linux | `yay -S t3code-bin` |
| Debian, Ubuntu | `.deb` from the GitHub releases |

For the `t3` command line instead:

```bash
curl -fsSL https://t3.codes/install.sh | sh     # macOS, Linux
npx t3@latest                                   # try without installing (Node.js)
```

```powershell
irm https://t3.codes/install.ps1 | iex          # Windows
```

## Connect an agent

Install and sign in on the machine that runs the agents, then enable the provider under
**Settings → Providers**:

- Claude: `claude auth login`
- Codex: `codex login`
- OpenCode: `opencode auth login`
- Kiro: `kiro-cli login`

If a CLI is not on the server's `PATH`, set **Binary path** in that provider's settings.

## Server commands

| Command | Does |
|:---|:---|
| `t3 [path]` | Start the server and open the web app |
| `t3 serve` | Start without a browser (`--lan`, `--tailscale-serve`, `--port`) |
| `t3 up` | Set up remote access and the background service |
| `t3 pair` | Print a one-time pairing link and QR code |
| `t3 service install` | Run in the background |
| `t3 update` | Update |
| `t3 doctor` | Inspect the database and reclaim space |

`t3 thread` (`start`, `send`, `show`, `list`, with `--wait` and `--json`) scripts threads on the host.

## Permission modes

**The default for new threads is Full access**, which runs commands and edits without asking.
Change it under **Settings → Threads → New threads → Permissions**, or per thread from the composer.

| Mode | Behaviour |
|:---|:---|
| Supervised | Asks for commands and file changes |
| Auto-accept edits | Approves edits; commands may still ask |
| Auto | The provider's automatic review approves routine actions |
| Full access | No approval prompts |

Support differs by provider. OpenCode has no Auto mode and asks instead; Kiro has only Supervised
and Full access.

## Use it from your phone

- **T3 Connect** (recommended by the project): run `t3 up`, sign in, then sign in on the phone app
  with the same account. Turn on **Require approval for new devices** to vet each one.
- **LAN:** `t3 up --lan`, then `t3 pair` and scan the code.
- **Tailscale:** `t3 serve --tailscale-serve` or `t3 pair --tailscale`.

The host has to stay awake while you work.

## Share project actions with `t3.json`

Put a `t3.json` at the repository root so everyone gets the same setup and dev actions:

```json
{
  "$schema": "https://t3.codes/schema/t3.json",
  "defaultThreadEnvMode": "worktree",
  "scripts": [
    { "name": "Setup", "command": "pnpm install", "runOnWorktreeCreate": true },
    { "name": "Dev", "command": "pnpm dev", "previewUrl": "http://localhost:3000" }
  ]
}
```

A setting changed in the app overrides the file.

## Sources

- [pingdotgg/t3code README](https://github.com/pingdotgg/t3code)
- [Install](https://github.com/pingdotgg/t3code/blob/main/docs/user/install.md), [CLI reference](https://github.com/pingdotgg/t3code/blob/main/docs/user/cli.md), [permission modes](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md)
- [Remote access](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md), [t3.json](https://github.com/pingdotgg/t3code/blob/main/docs/user/t3-json.md)
