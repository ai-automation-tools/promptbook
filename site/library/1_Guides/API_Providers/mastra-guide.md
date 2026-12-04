---
title: "🧭 Mastra Guide: TypeScript Framework for AI Agents and Workflows"
tags: ["agent-guides", "mastra", "typescript", "agents", "workflows", "mcp", "framework"]
category: "Agent_Guides"
subcategory: "API_Providers"
checked: 2026-12-02
repo: mastra-ai/mastra
---

<!-- Last Updated: 2026-12-02 - Checked against the Mastra README; API details live in mastra.ai/docs -->

# Mastra Guide

Mastra is a TypeScript framework for AI agents and applications. It plugs into React, Next.js and
Node, or deploys as a standalone server. This guide is a map: what the pieces are, how to start a
project and where each piece is documented. It does not reproduce API signatures; read the linked
docs for those.

## Start a project

```bash
npm create mastra@latest
npm create mastra@latest <project-name> -- --llm <provider>   # openai, anthropic, google or xai
```

The README says this creates a default project, installs Mastra skills for coding assistants it
detects, and initialises Git when appropriate. Start the dev server with `npm run dev` and open
**Mastra Studio** at `http://localhost:4111` to build, test and manage agents, workflows and tools.
Requires a current Node.js; check the installation page for the exact version.

## The pieces

| Piece | What it does | Docs |
|:---|:---|:---|
| Model routing | One interface to 40+ providers (OpenAI, Anthropic, Gemini and more) | [mastra.ai/models](https://mastra.ai/models) |
| Agents | LLM plus tools, iterating until a final answer or a stopping condition | [agents](https://mastra.ai/docs/agents/overview) |
| Workflows | Graph-based engine with `.then()`, `.branch()`, `.parallel()` | [workflows](https://mastra.ai/docs/workflows/overview) |
| Suspend and resume | Pause an agent or workflow for human approval; state is kept in storage | [suspend and resume](https://mastra.ai/docs/workflows/suspend-and-resume) |
| Memory and RAG | Conversation history, retrieval from your sources, Observational Memory | [memory](https://mastra.ai/docs/memory/conversation-history), [RAG](https://mastra.ai/docs/rag/overview) |
| MCP | Author MCP servers that expose agents and tools | [MCP](https://mastra.ai/docs/tools-mcp/mcp-overview) |
| Evals and observability | Measure and refine agents in production | [evals](https://mastra.ai/docs/evals/overview), [observability](https://mastra.ai/docs/observability/overview) |

Choose an **agent** when the model should decide the steps, and a **workflow** when you need
explicit control over order, branching and parallelism. Use suspend and resume where a person must
approve a step; it needs a configured [storage](https://mastra.ai/docs/server-db/storage).

## UI and app integration

Mastra bundles into existing React, Next.js or Node apps, or ships as standalone endpoints. For
chat UIs it integrates with Vercel's AI SDK UI and CopilotKit.

## Using Mastra with a coding agent

The README offers a pre-built prompt that has your assistant ask for the project name and
provider, run the `npm create mastra@latest` command above, and start the dev server. The
[Build with AI guide](https://mastra.ai/reference/build-with-ai) covers making an agent a Mastra
expert.

## Licensing and contributions

Dual licence: Apache-2.0 for the core, and the Mastra Enterprise License for code in directories
named `ee/` (source-available; free for development and testing, licence needed for production).
Check `LICENSE.md` before using an `ee/` feature. Pull requests are limited to collaborators; well
reproduced issues are the way to contribute.

## Sources

- [mastra-ai/mastra README](https://github.com/mastra-ai/mastra)
- [Mastra docs](https://mastra.ai/docs)
