## What it does

Adds Claude as an agent in the AI Chat. It can run in two modes: through **Claude Code** (the `claude` CLI, signed in with your Claude plan), or through the **Claude API** with an API key. Nothing else in the chat changes; you pick Claude from the chat's agent picker.

## Getting started

1. Turn on this mod. It needs the Agent Runtime mod (a dependency) and the AI Chat mod to talk to it.
2. Run **Chat: Configure Claude…** from the command palette.
3. Choose a mode:
   - Claude Code: install it with `npm install -g @anthropic-ai/claude-code` and sign in. The menu offers to copy that command if `claude` is not found.
   - Claude API: pick "Use the Claude API", then paste your key (starts with `sk-ant-`). Use "Get an API Key…" to open the Anthropic console.
4. Select Claude in the chat and send a message.

## Features

- **Claude Code mode:** works in your open folder, keeps one session per chat (follow-up messages resume it) and shows the tools it uses. Models offered: `opus`, `sonnet`, `haiku`.
- **With the MCP Server mod on** (optional), Claude Code gets AICode's tools, so edits it proposes can be reviewed as a diff.
- **API mode:** streamed answers. Models offered: `claude-opus-5-5` (default), `claude-sonnet-5-5`, `claude-haiku-5-5`, `claude-fable-5-2`. The chat sends file context as text.
- The API key is stored in the macOS Keychain. It can also be read from `ANTHROPIC_API_KEY` in your login shell.
- **Open Agent in Terminal** (from the AI Chat, needs the Terminal AI mod) can start Claude Code interactively in CLI mode.

## Commands and shortcuts

| Command | Where |
| --- | --- |
| Chat: Configure Claude… | Command palette. No default shortcut. |

## Settings

- `mode`: `cli` (default) uses Claude Code with your Claude plan. `api` uses the Claude API with your key.

## Requirements

- Agent Runtime mod. MCP Server mod is optional.
- CLI mode: the `claude` command on your PATH and a Claude plan.
- API mode: an Anthropic API key (pay per use).
- Permissions: `process` (to run the CLI, `curl` and the Keychain tool) and `open-external` (to open the key page).
- In CLI mode, the AI Chat's "Full access" setting lets Claude edit files and run commands without asking.
