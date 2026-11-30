## What it does

Adds xAI's Grok as an agent in the AI Chat. It works in two modes: through a **Grok CLI** you installed yourself, or through the **xAI API** with an API key.

## Getting started

1. Turn on this mod (it needs the Agent Runtime mod).
2. Run **Chat: Configure Grok…** from the command palette.
3. Choose a mode:
   - CLI: install a Grok CLI that provides a `grok` command and sign in. This mod does not give an install command for it.
   - xAI API: pick "Use the xAI API" and paste your key (starts with `xai-`). "Get an API Key…" opens console.x.ai.
4. Select Grok in the chat and send a message.

## Features

- **CLI mode:** runs `grok -p` with your message in your open folder.
- **API mode:** streamed answers from the xAI chat completions API. The chat sends file context as text.
- Models offered: `grok-4` (API default) and `grok-code-fast-1`.
- The API key is stored in the macOS Keychain, or read from `XAI_API_KEY` in your login shell.

## Commands and shortcuts

| Command | Where |
| --- | --- |
| Chat: Configure Grok… | Command palette. No default shortcut. |

## Settings

- `mode`: `cli` (default) uses a Grok CLI you installed. `api` uses the xAI API with your key.

## Requirements

- Agent Runtime mod and the AI Chat mod.
- CLI mode: a `grok` command on your PATH that accepts `-p`.
- API mode: an xAI API key.
- Permissions: `process` and `open-external`.
