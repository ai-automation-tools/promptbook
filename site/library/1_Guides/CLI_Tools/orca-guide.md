---
title: "🐋 Orca Guide: Run Parallel Coding Agents in Worktrees"
tags: ["agent-guides", "orca", "orchestration", "worktrees", "multi-agent", "cli"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-23
repo: stablyai/orca
---

# Orca Guide

Orca is an MIT-licensed desktop app (macOS, Windows, Linux, with iOS and Android companions) that
runs any CLI coding agent, each task in its own git worktree. This guide covers install,
worktrees, remote machines, the `orca` CLI, orchestration and scheduled runs.

## Install

Download from [orca.dev/download](https://orca.dev/download) or the GitHub releases, or:

```bash
brew install --cask stablyai/orca/orca   # use the full name; bare `orca` is another app
yay -S stably-orca-bin                   # Arch Linux
```

Bring your own agents: install and sign in to Claude Code, Codex, OpenCode or any other CLI agent
first.

## Worktrees

Every task gets its own checkout and branch, so parallel agents do not overwrite each other. A new
worktree lacks gitignored files (dependencies, local secrets). Fill the gap with **Worktree Shared
Paths** in the repository settings, `worktree.sharedDirectories` in `orca.yaml`, or a
`.worktreeinclude` file. Deleting a worktree removes its folder and branch, after a confirmation.

## Where agents run

| Mode | Files and agents live on | Good for |
|:---|:---|:---|
| Local | Your desktop | Everyday work |
| SSH target | A host you reach over SSH | Dev boxes, GPU hosts, a VPS |
| Remote Orca Server | A machine running Orca or `orca serve` | Agents that outlive your laptop, phone access |
| Cloud VM | A disposable VM per workspace, on your account | Isolation |

## The `orca` CLI

Register it under **Settings → General → Orca CLI**. On Linux the command is `orca-ide`.

```bash
orca status --json
orca worktree create --repo id:<repoId> --name my-task --issue 123 --json
orca worktree ps --json
orca terminal read --json
orca terminal send --text "npm test" --enter --json
orca terminal wait --for tui-idle --timeout-ms 30000 --json
```

Give your agents the matching skill so they can drive it:

```bash
npx skills add https://github.com/stablyai/orca --skill orca-cli
```

## Orchestration (experimental)

One agent splits a job and supervises workers. Enable it under **Settings → Experimental**.

```bash
orca orchestration run-create --objective "Split checkout QA and summarize blockers"
orca orchestration task-create --spec "Audit billing settings for mobile layout" --task-title "Billing audit"
orca orchestration worker-start --task <taskId> --worktree new-child --name billing-audit --agent codex
```

## Scheduled automations

```bash
orca automations create \
  --name "Weekday triage" \
  --trigger weekdays --time 09:00 \
  --prompt "Triage new issues and summarize blockers" \
  --provider codex --repo my-repo \
  --disabled --json
```

`--trigger` also takes a cron expression. `--precheck "<command>"` skips a run when the command
exits non-zero. Create with `--disabled` while you tune the prompt.

## Privacy and limits

Orca collects anonymous usage data; its [telemetry docs](https://orca.dev/docs/telemetry) say what
and how to opt out. The status bar tracks each provider's rate limits and reset times.

## Sources

- [stablyai/orca README](https://github.com/stablyai/orca)
- [CLI overview](https://orca.dev/docs/cli/overview), [orchestration](https://orca.dev/docs/cli/orchestration), [automations](https://orca.dev/docs/cli/automations)
- [Worktrees](https://orca.dev/docs/model/worktrees), [ways to run](https://orca.dev/docs/ways-to-run), [usage tracking](https://orca.dev/docs/agents/usage-tracking)
