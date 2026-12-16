---
title: "🤖 Agno Guide: Agents, Teams and the AgentOS Runtime (Python)"
tags: ["agent-guides", "agno", "agentos", "agents", "sdk", "multi-agent", "mcp"]
category: "Agent_Guides"
subcategory: "API_Providers"
checked: 2026-12-16
repo: agno-agi/agno
---

<!-- Last Updated: 2026-12-16 - Checked against the Agno README and docs.agno.com (SDK, runtime, human in the loop, coding agents) -->

# Agno Guide

Agno is a Python SDK for agents, teams and workflows, plus **AgentOS**, a FastAPI runtime that serves
them over a REST API, an MCP server and chat interfaces such as Slack. The README now pitches the
whole thing as a "proactive agent platform": you set goals, agents watch sources such as GitHub and
Slack, and work is proposed and tracked. This guide covers the SDK basics, teams, serving with
AgentOS, human approval and the optional platform starter.

## Install

```bash
uv venv --python 3.12
uv pip install -U "agno[openai]"        # the SDK plus one model provider
export OPENAI_API_KEY="your_openai_api_key_here"
uv pip install -U "agno[os]"            # adds the AgentOS dependencies
uv pip install "agno[sqlite]"           # for SqliteDb sessions
```

Agno sends one anonymous telemetry event per agent (prompts and outputs are not sent). Turn it off
with `AGNO_TELEMETRY=false`.

## Three primitives

| Class | What it does | Result of `run()` |
|:---|:---|:---|
| `Agent` | A model with instructions and tools | `RunOutput` |
| `Team` | A leader that delegates to member agents or nested teams | `TeamRunOutput` |
| `Workflow` | Explicit steps, branches, loops and parallel execution over agents, teams and plain functions | `WorkflowRunOutput` |

Each has `run()` and `arun()`; agents also take `stream=True` (add `stream_events=True` for tool-call
events) and `print_response()` for terminal output.

## An agent with a tool

Agno reads a tool's signature, type hints and docstring to describe it to the model; the body runs
in your process.

```python
from agno.agent import Agent
from agno.models.openai import OpenAIResponses

NOTES = {"api-42": "Adopt cursor pagination. Sam will update the client by May 12."}

def get_meeting_notes(meeting_id: str) -> str:
    """Return the notes for a meeting by ID."""
    return NOTES.get(meeting_id, "No notes found for this meeting ID.")

meeting_notes = Agent(
    id="meeting-notes",
    name="Meeting Notes",
    model=OpenAIResponses(id="gpt-6.1-sol"),
    tools=[get_meeting_notes],
    instructions=["Separate decisions from proposals. Include owners and deadlines."],
)

print(meeting_notes.run("List the action items from meeting api-42.").content)
```

Key `Agent` parameters: `id` (set it for a stable API URL), `model`, `instructions`, `tools`,
`input_schema` / `output_schema`, `db`, `knowledge`, `learning`, `filesystem`. `tool_call_limit` caps
tool calls per run and `result.tools` lists which ran.

For conversation history, give the agent a database and turn history on:

```python
from agno.db.sqlite import SqliteDb

agent = Agent(
    model=OpenAIResponses(id="gpt-6.1-sol"),
    db=SqliteDb(db_file="meetings.db"),
    tools=[get_meeting_notes],
    add_history_to_context=True,
    num_history_runs=5,
)
agent.print_response("List action items from meeting api-42.", session_id="review")
agent.print_response("Who owns the client update?", session_id="review")
```

A new `session_id` starts a separate conversation.

## Teams

`Team(members=[...], mode=...)` picks how the leader delegates:

| `TeamMode` | Delegation |
|:---|:---|
| `coordinate` (default) | Leader picks members and writes a task for each, then synthesises |
| `route` | Leader picks one member; its answer is returned directly |
| `broadcast` | Every member gets the same task; leader combines the answers |
| `tasks` | Leader keeps a shared task list over several iterations (`max_iterations` bounds it) |

Members without a model inherit the team's. In broadcast mode `run()` goes member by member while
`arun()` runs them concurrently.

```python
from agno.team import Team, TeamMode

review_team = Team(
    id="api-review",
    name="API Review",
    model=OpenAIResponses(id="gpt-6.1-sol"),
    mode=TeamMode.broadcast,
    members=[compatibility, migration],   # two Agents with role= set
    instructions="Combine the reviews into a single migration guide.",
)
```

## Serve it with AgentOS

AgentOS wraps agents, teams and workflows in one app. Everything registered becomes available in the
AgentOS UI, the API and the MCP server.

```python
# Import AgentOS the way the starter's app/main.py does.
agent_os = AgentOS(
    agents=[meeting_notes],
    db=db,            # sessions, memory, traces, schedules
    mcp=True,         # MCP server
    tracing=True,
    scheduler=True,   # recurring runs
)
app = agent_os.get_app()

if __name__ == "__main__":
    agent_os.serve(app="app.main:app", host="127.0.0.1", port=8000, reload=False)
```

A registered agent is reachable at `POST /agents/<id>/runs`. Access is controlled with
`user_isolation`, `authorization`, `mcp_auth` and a user directory (the starter turns auth off only
in a `dev` environment). Open **os.agno.com**, choose **Connect OS**, type **Local**, endpoint
`http://localhost:8000`, to get the control plane over your local server.

## Human in the loop

| Decorator | Behaviour |
|:---|:---|
| `@tool(requires_confirmation=True)` | Pause before running and show the proposed arguments |
| `@tool(requires_user_input=True)` | Ask a person for arguments |
| `@tool(external_execution=True)` | Hand the call back to your app to run |
| `@approval` | A blocking approval record a reviewer must resolve |
| `@approval(type="audit")` | Record a completed human step for auditing |

```python
from agno.approval import approval
from agno.tools import tool

@approval
@tool(requires_confirmation=True)
def approve_reply(issue_number: int, reply: str) -> str:
    """Prepare an approved reply for a GitHub issue."""
    return f"Issue {issue_number}: {reply}"
```

Over the API: `GET /approvals/{approval_id}`, `POST /approvals/{approval_id}/resolve` with
`{"status":"approved"}` or `{"status":"rejected"}`, then
`POST /agents/{agent_id}/runs/{run_id}/continue` with the `session_id`. A new message to `/runs`
starts a different run, so use the continue route. Approval covers the decorated tool only; if the
agent can do the same thing through another tool or a shell, limit that through its credentials.

## The platform starter

The quickest route to the full platform is to give your coding agent a prompt from the setup page:
clone one of the `agentos-<cloud>` template repos (Docker, Render, Railway, AWS, GCP, Fly,
Kubernetes, Azure, Modal) and run its `setup-platform` skill. It starts AgentOS and PostgreSQL and
checks the API and MCP connection; you add model keys to `.env`. On top of the runtime, the platform
adds:

- **Super Agent**, a built-in team that builds agents and delegates work.
- **CompanyOS**, with Goals, Routines (schedules) and Tasks that move from proposal to review.
- **Coding agents**: Claude Code and Codex served through AgentOS, with Docker or AWS AgentCore
  sandboxes (`create_claude_agent()`, `create_codex_agent()`; default IDs `claude-1`, `codex-1`).

Submit a background run to a coding agent with `POST $AGENTOS_URL/agents/$AGENT_ID/runs` and the form
fields `message`, `background=true` and `stream=false`; it returns `202 Accepted`, and you fetch the
result with `GET /agents/$AGENT_ID/runs/$RUN_ID?session_id=$SESSION_ID`. Both calls need a bearer
token from a service account allowed to run the agent.

## Sources

- [agno-agi/agno README](https://github.com/agno-agi/agno)
- [docs.agno.com index (llms.txt)](https://docs.agno.com/llms.txt)
- [Agent SDK overview](https://docs.agno.com/features/sdk/overview.md)
- [Agents](https://docs.agno.com/features/sdk/agents.md) and [Teams](https://docs.agno.com/features/sdk/teams.md)
- [Agent Runtime](https://docs.agno.com/features/runtime.md)
- [Human in the loop](https://docs.agno.com/features/human-in-the-loop.md)
- [Set up your agent platform](https://docs.agno.com/agent-platform/setup.md)
- [Coding agents on your platform](https://docs.agno.com/features/coding-agents/overview.md)
