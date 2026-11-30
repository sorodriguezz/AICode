## What it does

Opens agent command-line tools (the CLIs provided by agent mods) in a terminal tab or split, and pastes editor context into the agent you choose. It runs in the terminal, separately from any chat view. It adds no agent of its own: the agents come from the Agent Runtime mod and from profiles you define.

## Getting started

1. Run **Open Agent…** from the command palette, or use the robot button in the terminal toolbar.
2. Pick an agent. If its CLI is not ready, the mod asks the agent to configure it first and tells you if that is not enough.
3. The agent starts in your workspace folder and its tab is labeled `CLI`, or `MCP` when AICode MCP was passed to it.

## Features

- Open an agent in a new terminal, or in a split of the active one (**Open Agent in Split…**).
- Add your own agent CLI with **Add Agent Profile…**: a name and an executable on the PATH or a full path.
- Send the current selection or the whole current file (including unsaved changes) to an agent terminal. The text is pasted with the file location and is not submitted, so you can edit it before pressing Enter. Context over 64,000 characters is refused.
- If the MCP Server mod is enabled and the agent supports it, the agent is started with the AICode MCP connection.
- Both send commands also appear in the editor context menu, and the launch commands in the terminal's New menu.

## Commands

All are in the Terminal AI category and have no default shortcut:

- Open Agent…
- Open Agent in Split…
- Add Agent Profile…
- Send Selection to Agent Terminal…
- Send File to Agent Terminal…

## Settings

- `agentProfiles`: extra agent CLIs as a list of `{ "name": "My agent", "command": "agent-cli", "args": [] }`. Commands use the login-shell PATH and start in the current workspace.

## Requirements

- Needs the Terminal mod and the Agent Runtime mod (`aicode.agent-runtime`).
- Optional: the MCP Server mod, so agents can see your editor.
- Requests no permissions of its own.
