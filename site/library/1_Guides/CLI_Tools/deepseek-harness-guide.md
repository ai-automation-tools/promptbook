---
title: "🐋 DeepSeek Harness Guide: the Plugin-Based Agent (dsh)"
tags: ["agent-guides", "deepseek-harness", "deepseek", "coding-agent", "plugins", "mcp", "headless"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-30
repo: deepseek-ai/deepseek-harness
---

# DeepSeek Harness Guide

DeepSeek Harness (`dsh`) is DeepSeek's open-source agent harness. Everything in it is a plugin. You
run it as a local Web UI, as a one-shot headless command, or behind an SDK or ACP client. This guide
covers first run, models, permissions, headless use, MCP and skills.

It is a **developer preview**: the project warns that compatibility-breaking changes will happen. Its
safety notice says it has not had a security audit, so run it with least privilege, in a VM or
container where you can, and keep backups.

## Run it

The npm package needs Node.js `^24.22.3` or `>=26.13.1`.

```bash
npx @deepseek-ai/dsh web                  # Web UI at http://127.0.0.1:3080
npx @deepseek-ai/dsh web --no-open        # do not open a browser
npx @deepseek-ai/dsh web --port 8080
```

The directory you start it from is the default workspace root. In the Web UI:

1. Open **Settings → Models**, paste a DeepSeek API key and save. No restart needed.
2. Click **Choose workspace**, add your project folder and select it. The composer stays disabled
   until you do.

The examples below write `dsh`; use `npx @deepseek-ai/dsh` in its place if you have not installed it.

## Models

- **Other providers:** **Add model provider**, pick one (`anthropic`, `openai`, `moonshotai`, `zai`
  and others), enter its key.
- **Gateways and self-hosted:** choose **Custom model API** and pick the protocol (OpenAI Chat
  Completions, OpenAI Responses, Anthropic Messages or Gemini API).
- Keys are stored in `$DSH_HOME/.credentials.yaml`. The Web profile's own settings are written to
  `$DSH_HOME/profiles/web/cordis.patch.yml`:

```yaml
- id: llm-pi-ai
  config:
    providers:
      my-gateway:
        apiKeyEnv: GATEWAY_API_KEY
        api: openai-completions
        baseURL: https://gateway.example/v1
        models:
          - id: legacy-chat
```

A config override replaces the whole entry, so keep the other providers and fields when you edit one.

**Check before using a local or third-party model:** background tasks such as session titles can
still go to DeepSeek, and **Settings → General → Data management → Upload session log when using the
official model API** is on by default. Eligible DeepSeek requests can then include pending session
events and environment details. Turn it off if that matters to you.

## Permissions

Two presets ship: `workspace-write` (sandbox to the workspace, ask for approval) and
`danger-full-access` (no sandbox, never ask). The project says sandboxing and approvals reduce risk
but do not guarantee isolation.

## Headless runs

```bash
dsh headless "run the tests"
echo "run the tests" | dsh headless -
dsh headless --json "run the tests"                  # newline-delimited run events
dsh headless --permission-mode workspace-write --add-dir /repo/.git "commit the fix"
dsh headless --session-id <id> "continue"
```

The answer goes to stdout and diagnostics to stderr. `--approval-policy never` turns off approval
prompts.

## Profiles and plugins

A profile is an ordered stack of plugin bundles plus your own `cordis.patch.yml`, under
`$DSH_HOME/profiles/<name>`. `web`, `headless`, `sdk` and `acp` ship with it.

```bash
dsh plugin --profile <name> add <package>     # forwards to pnpm in the profile
dsh --profile web --dump-config               # print the composed config and exit
dsh --profile acp                             # serve an Agent Client Protocol client over stdio
```

Plugins are third-party code. Review them before installing.

## MCP

Servers are opt-in. Add them in Settings (Web and Desktop), or as one `dsh-mcp-client` entry per
server in a profile:

```yaml
- id: mcp-github
  name: '@deepseek-ai/dsh-mcp-client'
  config:
    serverName: github
    transport: stdio                 # or streamable-http, with url and headers
    command: npx
    args: ['-y', '@modelcontextprotocol/server-github']
    env:
      GITHUB_TOKEN: !!js process.env.GITHUB_TOKEN
```

Tools appear as `mcp__<serverName>__<tool>`. Set `toolLoading: on-demand` to keep a large server's
tools out of the list until an agent loads them.

## Skills

A skill is `<name>/SKILL.md` or a flat `<name>.md`, with a kebab-case name. When two share a name,
the first root in this list wins:

1. `<project>/.dsh/skills`
2. `<project>/.agents/skills`
3. Any configured `customSkillDirs`
4. `$DSH_HOME/skills`
5. The user `.agents` home's `skills` folder

## Sources

- [README](https://github.com/deepseek-ai/deepseek-harness/blob/main/README.md) and [safety notice](https://github.com/deepseek-ai/deepseek-harness/blob/main/SAFETY.md)
- [Web UI guide](https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/user/guide/index.md)
- [Model configuration](https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/user/guide/providers.md)
- [CLI help](https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/cli-help.md) and [CLI README](https://github.com/deepseek-ai/deepseek-harness/blob/main/apps/cli/README.md)
- [Permission presets](https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/subsystems/permission-presets.md), [skills](https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/subsystems/skills.md), [MCP client](https://github.com/deepseek-ai/deepseek-harness/blob/main/packages/mcp/mcp-client/README.md)
- [`@deepseek-ai/dsh` on npm](https://www.npmjs.com/package/@deepseek-ai/dsh) (Node.js requirement)
