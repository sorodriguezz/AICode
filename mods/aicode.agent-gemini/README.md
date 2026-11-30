## What it does

Adds Google's Gemini as an agent in the AI Chat. It works in two modes: through the **Gemini CLI** (signed in with your Google account), or through the **Gemini API** with an API key.

## Getting started

1. Turn on this mod (it needs the Agent Runtime mod).
2. Run **Chat: Configure Gemini…** from the command palette.
3. Choose a mode:
   - Gemini CLI: install it with `npm install -g @google/gemini-cli` and sign in. The menu offers to copy the command if `gemini` is not found.
   - Gemini API: pick "Use the Gemini API" and paste your key. "Get an API Key…" opens Google AI Studio.
4. Select Gemini in the chat and send a message.

## Features

- **CLI mode:** runs `gemini -p` in your open folder. The AI Chat's "Full access" setting adds `--yolo`, which approves every tool call without asking.
- **API mode:** streamed answers; the chat sends file context as text. Declined requests are reported in the chat.
- Models offered in both modes: `gemini-2.5-pro` (API default) and `gemini-2.5-flash`.
- The API key is stored in the macOS Keychain, or read from `GEMINI_API_KEY` or `GOOGLE_API_KEY` in your login shell.
- **Open Agent in Terminal** (AI Chat, needs the Terminal AI mod) can start the Gemini CLI interactively.

## Commands and shortcuts

| Command | Where |
| --- | --- |
| Chat: Configure Gemini… | Command palette. No default shortcut. |

## Settings

- `mode`: `cli` (default) uses the Gemini CLI with your Google account. `api` uses the Gemini API with your key.

## Requirements

- Agent Runtime mod and the AI Chat mod.
- CLI mode: the `gemini` command on your PATH.
- API mode: a Gemini API key.
- Permissions: `process` and `open-external`.
