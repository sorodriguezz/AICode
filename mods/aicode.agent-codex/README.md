## What it does

Adds OpenAI's Codex as an agent in the AI Chat. It works in two modes: through the **Codex CLI** (signed in with your ChatGPT plan), or through the **OpenAI API** with an API key.

## Getting started

1. Turn on this mod (it needs the Agent Runtime mod).
2. Run **Chat: Configure Codex…** from the command palette.
3. Choose a mode:
   - Codex CLI: install it with `npm install -g @openai/codex` and sign in. The menu offers to copy the command if `codex` is not found.
   - OpenAI API: pick "Use the OpenAI API" and paste your key (starts with `sk-`). "Get an API Key…" opens the OpenAI keys page.
4. Select Codex in the chat and send a message.

## Features

- **CLI mode:** runs `codex exec` in your open folder. With the optional MCP Server mod on, Codex gets AICode's tools so proposed edits open as a diff to review.
- **API mode:** streamed answers from the OpenAI Responses API. The chat sends file context as text.
- Models offered in both modes: `gpt-5` (API default), `gpt-5-codex`, `gpt-5-mini`.
- The API key is stored in the macOS Keychain, or read from `OPENAI_API_KEY` in your login shell.
- **Open Agent in Terminal** (AI Chat, needs the Terminal AI mod) can start Codex interactively in CLI mode.

## Commands and shortcuts

| Command | Where |
| --- | --- |
| Chat: Configure Codex… | Command palette. No default shortcut. |

## Settings

- `mode`: `cli` (default) uses the Codex CLI with your ChatGPT plan. `api` uses the OpenAI API with your key.

## Requirements

- Agent Runtime mod. MCP Server mod is optional.
- CLI mode: the `codex` command on your PATH and a ChatGPT plan.
- API mode: an OpenAI API key (pay per use).
- Permissions: `process` and `open-external`.
- In CLI mode, the AI Chat's "Full access" setting runs Codex without approvals or its sandbox.
