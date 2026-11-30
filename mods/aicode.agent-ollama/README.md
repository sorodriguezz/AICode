## What it does

Adds local models, run through Ollama, as an agent in the AI Chat. It can call `ollama run` for each message, or talk to the local Ollama server. No API key is needed, and the mod only uses the `ollama` command or the server at `127.0.0.1:11434` on your machine.

## Getting started

1. Install Ollama from https://ollama.com/download and pull a model.
2. Turn on this mod (it needs the Agent Runtime mod).
3. Run **Chat: Configure Ollama…** from the command palette and choose a mode.
4. Select Ollama in the AI Chat, set the model name, and send a message.

## Features

- **API mode (default):** uses the local server (`ollama serve`, port 11434). The conversation is sent as messages and the answer streams in.
- **CLI mode:** runs `ollama run <model>` once per message.
- Models offered: `llama3.2` (default), `qwen2.5-coder`, `deepseek-r1`, `gpt-oss`. You can type any other model name you have pulled.
- Models only see text the chat sends; the CLI mode does not read your folder.
- **Open Agent in Terminal** (AI Chat, needs the Terminal AI mod) can start `ollama run` interactively in CLI mode.

## Commands and shortcuts

| Command | Where |
| --- | --- |
| Chat: Configure Ollama… | Command palette. No default shortcut. |

## Settings

- `mode`: `api` (default) uses the local Ollama server. `cli` runs `ollama run` for each message.

## Requirements

- Agent Runtime mod and the AI Chat mod.
- Ollama installed, with the server running for API mode and `ollama` on your PATH for CLI mode.
- Permissions: `process` and `open-external`.
