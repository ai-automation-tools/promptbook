---
title: "🧠 Deep Agents Guide: LangChain's Batteries-Included Agent Harness (Python)"
tags: ["agent-guides", "langchain", "deepagents", "harness", "sdk", "subagents", "mcp"]
category: "Agent_Guides"
subcategory: "API_Providers"
checked: 2026-12-16
repo: langchain-ai/deepagents
---

<!-- Last Updated: 2026-12-16 - Checked against the deepagents README and the LangChain Deep Agents docs (overview, customization, backends) -->

# Deep Agents Guide

Deep Agents is LangChain's open source **agent harness**: an opinionated agent that runs out of the
box, with planning, a virtual filesystem, sub-agents, context management, skills, memory and
human-in-the-loop approval already wired in. You call one function, `create_deep_agent`, and get back
a LangGraph graph you can invoke, stream, checkpoint and deploy. This guide covers install, the
function's parameters, backends, sub-agents, approval gates and permissions.

For the terminal coding agent built on the same SDK, see the Deep Agents Code guide in `CLI_Tools`.

## Where it sits

| Layer | What it is |
|:---|:---|
| LangGraph | The graph runtime (streaming, persistence, checkpointing) |
| LangChain `create_agent` | A minimal agent harness on top of LangGraph |
| Deep Agents | A more opinionated harness on top of `create_agent`, with filesystem, sub-agents, context management and skills bundled in |

Pick Deep Agents for long, multi-step work where you want those defaults. Pick `create_agent` for a
lighter harness, or LangGraph when the agent loop itself is the wrong shape. Any LangGraph
`CompiledStateGraph` can be passed in as a sub-agent. The TypeScript version is a separate repo,
[`langchain-ai/deepagentsjs`](https://github.com/langchain-ai/deepagentsjs).

## Install and first run

```bash
uv add deepagents
```

```python
from deepagents import create_deep_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "what is the weather in sf"}]}
)
```

Models use the `provider:model` string form (the docs show `openai:`, `anthropic:`, `google_genai:`,
`openrouter:`, `fireworks:`, `baseten:` and `ollama:`), or pass an initialised LangChain chat model.
Install the provider's extra first, for example `uv add "langchain[openai]"`, and set its API key in
the environment. Any model that supports tool calling works, including self-hosted ones via Ollama,
vLLM or llama.cpp.

## `create_deep_agent` parameters

| Parameter | What it does |
|:---|:---|
| `model` | Which model to use (string or chat model instance) |
| `system_prompt` | Custom instructions for the agent |
| `tools` | Your own functions, LangChain tools or MCP server tools |
| `memory` | `AGENTS.md` files loaded at startup, e.g. `["./AGENTS.md"]` |
| `skills` | Skills directories loaded on demand, e.g. `["./skills/"]` |
| `backend` | The filesystem backend (`StateBackend` by default) |
| `permissions` | Path-level access control for the filesystem tools |
| `subagents` | Custom sub-agents for delegated tasks |
| `middleware` | Extra middleware merged into the Deep Agents stack |
| `interrupt_on` | Pause before named tool calls for human approval |
| `response_format` | Structured output schema |
| `checkpointer`, `store` | LangGraph persistence; a checkpointer is required for approval gates |
| `context_schema`, `state_schema` | Per-run runtime context and custom graph state |

The full signature is in the [API reference](https://reference.langchain.com/python/deepagents/).

## Built-in filesystem tools

The harness gives the model `ls`, `read_file`, `write_file`, `edit_file`, `delete`, `glob` and
`grep`. `execute` (shell) appears only with a sandbox backend or `LocalShellBackend`. `delete`
needs `deepagents>=0.7`; a backend that cannot delete hides the tool. `read_file` returns up to
1,000 lines by default from `deepagents>=0.7.44` (100 before).

## Backends

| Backend | Where files live |
|:---|:---|
| `StateBackend` | In the agent's graph state (default; per-thread, in memory) |
| `FilesystemBackend` | Real files under a root directory |
| `LocalShellBackend` | Real files **and** unrestricted shell on your host |
| `StoreBackend` | A LangGraph store, for memory that outlives a thread |
| `CompositeBackend` | Routes path prefixes to different backends |
| Sandbox backends | A remote sandbox that also provides `execute` |

Route long-term memory to a store and keep everything else in state:

```python
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={"/memories/": StoreBackend(namespace=lambda _rt: ("memories",))},
    ),
    store=InMemoryStore(),  # the store goes to create_deep_agent, not the backend
)
```

`FilesystemBackend` and `LocalShellBackend` give the agent real access to your machine. The docs
list them for local development CLIs and CI only, not for web servers or multi-tenant services, and
warn that the agent can read secrets such as `.env` files. Use `virtual_mode=True` with `root_dir`
to block `..`, `~` and absolute paths outside the root, turn on approval gates, and use a sandbox
backend for production.

## Sub-agents

A sub-agent runs with its own context window, so detailed work does not bloat the main thread:

```python
research_subagent = {
    "name": "research-agent",
    "description": "Used to research more in depth questions",
    "system_prompt": "You are a great researcher",
    "tools": [internet_search],           # your own function
    "model": "openai:gpt-6.1-sol",        # optional; defaults to the main agent's model
}

agent = create_deep_agent(model="anthropic:claude-sonnet-5", subagents=[research_subagent])
```

## Human approval and permissions

`interrupt_on` pauses before named tools. It needs a checkpointer so the run can resume:

```python
from langgraph.checkpoint.memory import MemorySaver

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    tools=[remove_file, fetch_file, notify_email],
    interrupt_on={
        "remove_file": True,   # approve, edit, reject or respond
        "fetch_file": False,   # never pause
        "notify_email": {"allowed_decisions": ["approve", "reject"]},  # no editing
    },
    checkpointer=MemorySaver(),   # required
)
```

`permissions` is separate: declarative allow/deny rules on filesystem paths, checked before the
backend is called.

```python
from deepagents import FilesystemPermission

permissions=[FilesystemPermission(operations=["write"], paths=["/policies/**"], mode="deny")]
```

## Memory and skills

`memory=["./AGENTS.md"]` loads those files at startup. `skills=["./skills/"]` points at a skills
directory; the agent loads a skill's instructions only when a task needs them.

## Security model

Deep Agents "trusts the LLM": the agent can do anything its tools allow. Enforce limits in the tools,
permissions and sandbox, not in the prompt.

## Running it for production

Two paths in the docs: **LangSmith Managed Agents** (LangSmith runs the harness, Agent Server,
sandboxes and schedules) or **self-hosting** the SDK in your own process, container or a custom Agent
Server. LangSmith tracing is optional but the docs recommend it for debugging.

## Sources

- [langchain-ai/deepagents README](https://github.com/langchain-ai/deepagents)
- [Deep Agents overview](https://docs.langchain.com/oss/python/deepagents/overview.md)
- [Customize Deep Agents](https://docs.langchain.com/oss/python/deepagents/customization.md)
- [Backends](https://docs.langchain.com/oss/python/deepagents/backends.md)
