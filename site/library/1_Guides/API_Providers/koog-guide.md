---
title: "🐕 Koog Guide: JetBrains' Kotlin and Java Framework for AI Agents"
tags: ["agent-guides", "koog", "jetbrains", "kotlin", "java", "agents", "mcp", "framework"]
category: "Agent_Guides"
subcategory: "API_Providers"
checked: 2026-12-09
repo: JetBrains/koog
---

<!-- Last Updated: 2026-12-09 - Checked against the Koog README and docs.koog.ai (v1.4.0) -->

# Koog Guide

Koog is JetBrains' open-source framework for building AI agents in Kotlin or Java: a typed DSL,
tools, graph or functional workflows, history compression, persistence, tracing and MCP, with
Spring Boot and Ktor integrations. It reached 1.0 in May 2026 with a stable-API promise and is at
1.4.0 as of this guide. This guide covers install, a first agent, tools, and the stable/beta split.

## Install

Requirements per the quickstart: JDK 17+, Kotlin 2.2.0+, Gradle 8.0+ or Maven 3.8+. The README's
current line asks for Kotlin 2.3.10+ on the JVM (2.4+ for JS, WasmJS, iOS), so check it when you
upgrade.

```kotlin
dependencies {
    implementation("ai.koog:koog-agents:1.4.0")             // stable modules
    implementation("ai.koog:koog-agents-additions:1.4.0-beta") // beta modules
}
```

Maven artifacts carry the platform suffix: `koog-agents-jvm` and `koog-agents-additions-jvm`.
Keep `mavenCentral()` in your repositories.

## First agent

```kotlin
fun main() = runBlocking {
    val apiKey = System.getenv("OPENAI_API_KEY") ?: error("The API key is not set.")

    val agent = AIAgent(
        promptExecutor = MultiLLMPromptExecutor(OpenAILLMClient(apiKey)),
        systemPrompt = "You are a helpful assistant. Answer user questions concisely.",
        llmModel = OpenAIModels.Chat.GPT4o
    )
    println(agent.run("Hello! How can you help me?"))
}
```

Java uses a builder:

```java
AIAgent<String, String> agent = AIAgent.builder()
    .promptExecutor(new MultiLLMPromptExecutor(openAIClient(apiKey)))
    .llmModel(OpenAIModels.Chat.GPT4o)
    .build();
String result = agent.run("Hello! How can you help me?");
```

Keep keys in environment variables, never in source.

## Providers

Each provider pairs a client with a model constant and an environment variable (from the quickstart):

| Provider | Variable | Client |
|:---|:---|:---|
| OpenAI | `OPENAI_API_KEY` | `OpenAILLMClient` |
| Anthropic | `ANTHROPIC_API_KEY` | `AnthropicLLMClient` |
| Google | `GOOGLE_API_KEY` | `GoogleLLMClient` |
| DeepSeek | `DEEPSEEK_API_KEY` | `DeepSeekLLMClient` |
| OpenRouter | `OPENROUTER_API_KEY` | `OpenRouterLLMClient` |
| Amazon Bedrock | `BEDROCK_API_KEY` | `BedrockLLMClient` |
| Mistral | `MISTRAL_API_KEY` | `MistralAILLMClient` |
| Ollama (local) | none | `OllamaClient()` |

`MultiLLMPromptExecutor` wraps clients so you can route between providers. Model constants such as
`AnthropicModels.Opus_4_1` or `OllamaModels.Meta.LLAMA_3_2` are listed on the LLM providers docs page.

## Tools from annotations (JVM only)

Implement `ToolSet`, mark functions with `@Tool`, describe them with `@LLMDescription`, and register
the set:

```kotlin
@LLMDescription("Tools for getting weather information")
class MyFirstToolSet : ToolSet {
    @Tool
    @LLMDescription("Get the current weather for a location")
    fun getWeather(
        @LLMDescription("The city and state/country") location: String
    ): String = "The weather in $location is sunny and 72°F"
}

val agent = AIAgent(
    promptExecutor = simpleOpenAIExecutor(apiToken),
    systemPrompt = "Provide weather information for a given location.",
    llmModel = OpenAIModels.Chat.GPT4o,
    toolRegistry = ToolRegistry { tools(MyFirstToolSet()) }
)
```

`@Tool(customName = "...")` renames a tool. Annotation tools are JVM-only; for multiplatform targets
use the class-based tool API.

## Agent styles

The docs describe three: **basic** agents (minimal config), **graph-based** agents (custom strategy
graphs with nodes, subgraphs and parallel node execution) and **functional** agents (a plain loop you
control). Start basic; move to a graph when you need branching, retries or typed hand-offs.

## Stable vs beta modules

Koog uses semantic versioning. Stable modules (`1.4.0`) keep their APIs until the next major release,
which ships at most once a year; minors ship at most monthly and only add or deprecate. Modules with
a `-beta` suffix (external integrations such as Spring AI, experimental GOAP planning, protocols
like A2A and Kotlin MCP) may change between minors. `koog-agents` is the stable umbrella;
`koog-agents-additions` pulls most beta modules, and a stable and a beta module at the same version
are compatible. Nightly builds come from the JetBrains Grazie Maven repository described in the
quickstart.

**Sources** (read 2026-12-09)

- README: https://github.com/JetBrains/koog
- Quickstart: https://docs.koog.ai/quickstart/
- Annotation-based tools: https://docs.koog.ai/tools/annotation-based-tools/
- Module versioning: https://docs.koog.ai/module-versioning/
- Release 1.4.0 (2026-11-30): https://github.com/JetBrains/koog/releases/tag/1.4.0
- Koog 1.0 announcement: https://blog.jetbrains.com/ai/2026/05/koog-1-0-is-out-stable-core-better-interop/
