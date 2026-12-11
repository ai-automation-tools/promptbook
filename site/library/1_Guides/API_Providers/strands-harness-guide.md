---
title: "🧵 Strands Harness Guide: A Ready-Made Agent in One Call (Python, TypeScript, Rust)"
tags: ["agent-guides", "strands", "aws", "agents", "harness", "sdk", "mcp"]
category: "Agent_Guides"
subcategory: "API_Providers"
checked: 2026-12-09
repo: strands-agents/harness-sdk
---

<!-- Last Updated: 2026-12-09 - Checked against the harness-sdk README and the Strands harness docs -->

# Strands Harness Guide

Strands Agents is an open-source agent SDK from AWS. Its **harness** is the fully assembled agent on
top of the SDK: one `create_harness()` call gives you a model, shell and file tools, web access,
prompt caching, context management, long-term memory and on-disk sessions, with defaults you can
override. Use the SDK underneath when you want to own the agent loop yourself. This guide covers the
three ways to start, the options that matter, and where the defaults live.

The monorepo `strands-agents/harness-sdk` holds the harness and SDK for Python, TypeScript and Rust
(Rust is a developer preview), the `strands` CLI and the docs site.

## Pick a start

| Start | Command |
|:---|:---|
| CLI, no code | `npm install -g @strands-agents/cli`, then run `strands` |
| Python library | `pip install strands-harness` (Python 3.10+) |
| TypeScript library | `npm install @strands-agents/harness` (Node.js 20+) |
| Rust library | `cargo add strands-harness strands` (Rust 1.96+, plus `tokio`) |

## CLI

Run `strands`, choose **Quickstart**, pick a provider (Amazon Bedrock, Anthropic, OpenAI, Google
Gemini, Ollama or LiteLLM), pick a model, then **Save and Launch**. The CLI detects credentials you
already have, such as an AWS profile or `OPENAI_API_KEY`. A key you paste is kept for the current
session only, so put it in your shell profile to reuse it.

Choose **Customize** to set the agent's name, instructions, tools, plugins, memory and tool
permissions; `/setup` reopens setup inside a chat.

```bash
strands --agent ./agent.ts                  # start from an exported agent
strands --model anthropic/claude-sonnet-5   # a different model for this run
strands --session-id api-design             # resume a saved session
```

When you want the agent inside an application, run `/export` in a chat. For Python and TypeScript it
writes a project whose `create_harness(...)` / `createHarness(...)` call carries your choices and
exports a ready-to-import `agent`. Rust does not export yet.

## First agent

```python
from strands_harness import create_harness

agent = create_harness()
agent("Find the slowest test in this repo and explain why it's slow")
```

```typescript
import { createHarness } from '@strands-agents/harness'

const agent = await createHarness()
await agent.invoke("Find the slowest test in this repo and explain why it's slow")
```

The default model is Claude Opus 5.5 on Amazon Bedrock (`bedrock/global.anthropic.claude-opus-5-5`),
so give it AWS credentials: a Bedrock API key in `AWS_BEARER_TOKEN_BEDROCK`, `aws configure` or the
`AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` variables, or an IAM role. Enable model access in the
Bedrock console.

To use another provider, pass `model="provider/name"` (TypeScript: `model: 'provider/name'`):

| Provider | Key | Example |
|:---|:---|:---|
| Anthropic | `ANTHROPIC_API_KEY` | `anthropic/claude-sonnet-5` |
| OpenAI | `OPENAI_API_KEY` | `openai/gpt-5.4` |
| Google | `GEMINI_API_KEY` | `google/gemini-2.5-flash` |
| Ollama | none (`ollama serve`, `ollama pull llama3.1`) | `ollama/llama3.1` |

The Rust harness covers Amazon Bedrock, Anthropic, OpenAI and Amazon Bedrock Mantle only.

## What you get by default

A tuned system prompt (explore before changing things, confirm before anything irreversible, verify
before calling a task done), reasoning on, prompt caching, automatic context management, long-term
memory, and a `generalist` subagent. Built-in tools: `shell`, `read`, `write`, `edit`, `web_fetch`,
`web_search`, `programmatic_tool_caller`, `subagent`.

Sessions persist under `./.agent/sessions`. Pass a fixed id and a later run picks the conversation up:

```python
agent = create_harness(session={"id": "api-design"})
```

## Options

Every argument to `create_harness` is optional. The ones you will touch first (Python names;
TypeScript uses camelCase, for example `mcpServers`, `builtinTools`, `contextManager`):

| Option | Default | Purpose |
|:---|:---|:---|
| `model` | `bedrock/global.anthropic.claude-opus-5-5` | `provider/name`, a bare Bedrock id, a router or a model instance |
| `effort` | `"auto"` | Reasoning effort; `"off"` or an explicit provider level |
| `instructions` | none | Domain text appended after the harness contract |
| `tools`, `plugins` | none | Your own tools and SDK plugins, added next to the built-ins |
| `mcp_servers` | none | MCP servers: a JSON file path or a mapping |
| `builtin_tools` | the list above | Enable a subset, or `[]` for none |
| `context_manager` | `"auto"` | `"auto"`, `"agentic"`, or off (off also disables offloading) |
| `session={"dir": ...}` | `./.agent/sessions` | Where sessions and offloaded artifacts live |
| `skills` | `./.agent/skills` when present | Folder or list scanned for Agent Skills |
| `memory` | on | File-based long-term memory, stored in `./.agent/memory` |
| `interventions` | none | Gate tool calls behind approval or a policy |

Any keyword the factory does not name is forwarded to the underlying SDK `Agent`, and an explicit
value beats the harness default. A full system prompt you pass replaces `instructions`.

## Use it from a coding agent

The README says a Strands plugin for Claude Code, Codex or Cursor adds framework selection,
scaffolding, tool authoring and LangGraph migration guidance, and that `strands-mcp` is an MCP server
that gives coding agents knowledge of Strands. Install steps are on the
"Use Strands with AI coding agents" docs page.

## Drop down to the SDK

When the defaults are not enough, install the bare SDK and build the agent yourself:

```python
# pip install strands-agents
from strands import Agent
from strands.vended_tools import http_request

agent = Agent(tools=[http_request])
```

TypeScript: `npm install @strands-agents/sdk` (Node.js 22+, ESM). The SDK also defaults to Amazon
Bedrock unless you pass a model.

**Sources** (read 2026-12-09)

- README: https://github.com/strands-agents/harness-sdk
- Harness quickstart: https://strandsagents.com/docs/user-guide/harness/quickstart/
- Harness configuration reference: https://strandsagents.com/docs/user-guide/harness/reference/configuration/
- Release `harness-cli/v0.7.0` (2026-12-04): https://github.com/strands-agents/harness-sdk/releases
