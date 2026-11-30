## What it does

Runs a local MCP server so agents outside the editor, such as Claude Code or Codex, can see what is open in AICode, propose edits, and drive the interface. It starts when AICode starts, and a status bar item shows `MCP` and the number of tool calls this session.

## Getting started

1. Run **Show Connection Details** from the command palette.
2. Copy the client configuration (JSON), or the ready-made `claude mcp add --transport http aicode …` command.
3. Paste it into your agent's MCP configuration.

## What it exposes

- Editors: list open editors, get the active editor with its selection, read an editor's text (including unsaved changes), and open a file at a line.
- Edits: propose an edit as a side-by-side diff. Nothing changes until you accept it, and an accepted edit goes into the buffer unsaved.
- Workspace: the open folder and the number of open editors.
- Interface: list and run any AICode command, read and change settings, list, show and move views, and open windows.

## Security

- It listens on `127.0.0.1` only, on a fixed port when free (otherwise any free port), at the path `/mcp`.
- Every request needs a bearer token, which is generated once and saved, so it stays the same across restarts. Requests that carry a browser Origin header are rejected.
- Anything holding the token can run any command, change any setting (including custom CSS) and read any file path from disk that is not already open. Treat the token like a password; the copied configuration includes it.
- Only local processes can reach it. Stop it with **Stop Server** when you do not need it.

## Commands

Under the MCP category, with no default shortcuts: Show Connection Details, Copy Client Configuration (JSON), Restart Server, Stop Server.

## Requirements

- Permissions: `mcp-server` to run the server and `fs:read` to read files not open in an editor.
- Optional: Terminal AI passes this connection to agents it launches.
