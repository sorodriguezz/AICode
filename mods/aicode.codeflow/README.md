## What it does

Connects AICode to the CodeFlow desktop app. You can start a CodeFlow flow from the editor with the active file or selection as input, and optionally let CodeFlow's agents use AICode's MCP server.

## Getting started

1. Install the CodeFlow app.
2. Press `mod+alt+f` (**Run a Flow…**), pick a recent flow or type a flow name.
3. CodeFlow opens through a `codeflow://flow/<name>` link and runs the flow. CodeFlow may ask before running a flow started from a link.

## Features

- Sends the file path, title, language, folder and either your selection (with line numbers) or the file text as flow input. Very large files are sent as path only.
- Remembers your last flows.
- **Copy AICode's MCP Server for CodeFlow** copies the connection so CodeFlow's agents can read and propose edits to what you have open. It needs the AICode MCP Server mod on; add it in CodeFlow under Settings, MCP servers, with transport `http`.

## Commands and shortcuts

| Command | Shortcut |
| --- | --- |
| CodeFlow: Open CodeFlow | |
| CodeFlow: Run a Flow… | `mod+alt+f` |
| CodeFlow: Copy AICode's MCP Server for CodeFlow | |

## Requirements

- The CodeFlow desktop app.
- Permission to open external apps and links.
- Optional: the AICode MCP Server mod. It shows in the sidebar, so the Primary Side Bar mod must be on.
