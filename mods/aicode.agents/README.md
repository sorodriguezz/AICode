## What it does

The AI Chat panel, in the secondary side bar. You chat with an AI agent about your code, with the active file, your selection and attached files as context. The agents themselves come from separate mods (Claude, Codex, Gemini, Grok, OpenCode, Cline, Ollama, Custom Agent Commands); turn on at least one.

## Getting started

1. Turn on this mod and at least one agent mod.
2. Open the Chat view (`Cmd/Ctrl+Alt+I`) in the secondary side bar.
3. Pick an agent and model under the input. If the agent is not set up, use **Chat: Configure Agent…**.
4. Type a message, or select code and press `Cmd/Ctrl+I` (Ask About Selection).

## Features

- Chats with history; the last 30 are kept, and you can reopen or delete them.
- Context chips: the active file (or selection) is included by default; add more with Add File / Add Selection.
- Slash commands: `/explain`, `/fix`, `/tests`, `/doc`, `/review`, `/clear`.
- Code blocks with buttons: Apply to Editor (opens as a diff to review), Insert at Cursor, Copy, Open in New Editor, and Run in Terminal for shell code when a terminal is available.
- File paths in answers (`src/main.ts:42`) are clickable and open in the editor.
- Edit or retry your last message; stop an answer in progress.
- Each answer shows tools used, time, and cost or tokens when the agent reports them.

## Commands and shortcuts

| Command | Shortcut |
| --- | --- |
| Chat: Ask About Selection | `Cmd/Ctrl+I` |
| Chat view (Chat) | `Cmd/Ctrl+Alt+I` |
| Chat: New Chat, Show Chats…, Add File to Chat, Add Selection to Chat | none |
| Chat: Select Agent…, Configure Agent…, Open Agent in Terminal | none |
| Chat: Delete All Past Chats… | none |

## Settings

- `autoApprove` (default on): lets CLI agents edit files and run commands without asking. Shown in the chat as "Full access" / "Restricted". It does not apply in API mode, where agents only answer.

## Requirements

- Secondary Sidebar and Agent Runtime mods.
- Optional: MCP Server (lets CLI agents propose edits as a diff), Terminal AI (needed for Open Agent in Terminal).
- Permissions: `fs:read` (to read files you attach) and `open-external`.
