---
title: "🐑 Herdr Guide: Run Many Coding Agents in One Terminal"
tags: ["agent-guides", "herdr", "multiplexer", "cli", "multi-agent", "worktrees", "ssh"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-30
repo: herdrdev/herdr
---

# Herdr Guide

Herdr is a terminal multiplexer built for coding agents. Each agent keeps a real terminal pane, the
sidebar shows which one is `working`, `blocked`, `done` or `idle`, and everything keeps running when
you close the window. It runs Claude Code, Codex, OpenCode, Pi and many others unchanged.

## Install

```bash
brew install herdr                              # or: mise use -g herdr
curl -fsSL https://herdr.dev/install.sh | sh    # Linux, macOS
```

```powershell
powershell -ExecutionPolicy Bypass -c "irm https://herdr.dev/install.ps1 | iex"
```

`herdr update` updates installs made by Herdr's own installer; update Homebrew and mise installs with
those tools. Running servers stay on the old version until restarted. Windows ARM64 runs the x86_64
build under emulation.

## First session

```bash
herdr            # start, or reattach to, the default session
claude           # inside a pane; or codex, pi, opencode, ...
```

Give each project its own workspace. The mouse does everything: click to focus, drag borders to
resize, right-click to split. Keys use a tmux-style prefix, `ctrl+b` by default:

| Action | Keys |
|:---|:---|
| Split right / down | `prefix+v` / `prefix+minus` |
| New tab | `prefix+c` |
| Move between panes | `prefix+h/j/k/l` |
| Workspace navigation | `prefix+w` |
| New workspace | `prefix+shift+n` |
| Jump to any agent | `prefix+g` |
| Detach, leave everything running | `prefix+q` |
| Show all bindings | `prefix+?` |

`herdr server stop` ends the session and its panes.

## Integrations

Herdr reads agent state from the screen. An integration lets it restore the same agent session after
a server restart, and for some agents reports state directly:

```bash
herdr integration install claude      # also: codex, copilot, cursor, opencode, pi, omp, kimi, qwen, grok, ...
herdr integration status
```

`blocked` detection is strict and pattern-based. An unfamiliar approval prompt can show as `idle`, so
**idle is not permission to send input**. Check the pane first, especially from scripts. When a state
looks wrong, run `herdr agent explain <target>`.

## Scripting and agent-to-agent control

```bash
herdr agent list
herdr agent start reviewer --kind codex --pane w1:p1
herdr agent prompt reviewer "review this change" --wait --timeout 600000
herdr agent wait reviewer --until blocked
herdr pane read w1:p1 --source recent-unwrapped --lines 120
herdr agent attach reviewer           # take one agent full screen; ctrl+b q detaches
```

`--wait` follows the agent's state, not whether its background jobs have finished.

## Git worktrees

One workspace per branch keeps parallel agents out of each other's files:

```bash
herdr worktree create --cwd ~/project --branch fix-auth --base main
herdr worktree list
herdr worktree remove --workspace <id>
```

## Remote machines

```bash
herdr --remote workbox                          # attach over SSH with your local keybindings
herdr --machine "Build machine" agent list      # run a command against a saved SSH machine
```

## Sources

- [README](https://github.com/herdrdev/herdr)
- Docs at the `v0.9.5` tag: [install](https://github.com/herdrdev/herdr/blob/v0.9.5/docs/next/website/src/content/docs/install.mdx), [quick start](https://github.com/herdrdev/herdr/blob/v0.9.5/docs/next/website/src/content/docs/quick-start.mdx), [keyboard](https://github.com/herdrdev/herdr/blob/v0.9.5/docs/next/website/src/content/docs/keyboard.mdx), [agents](https://github.com/herdrdev/herdr/blob/v0.9.5/docs/next/website/src/content/docs/agents.mdx), [CLI reference](https://github.com/herdrdev/herdr/blob/v0.9.5/docs/next/website/src/content/docs/cli-reference.mdx)
