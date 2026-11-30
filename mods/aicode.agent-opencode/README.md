## What it does

Adds OpenCode as an agent in the AI Chat. Messages are sent to the `opencode` command-line tool (`opencode run`). OpenCode keeps its own providers and keys, so this mod has no API-key mode.

## Getting started

1. Turn on this mod (it needs the Agent Runtime mod).
2. Install the CLI with `npm install -g opencode-ai` and set up your provider in OpenCode itself (`opencode auth login`).
3. Run **Chat: Configure OpenCode…** from the command palette. If `opencode` is not found, the menu offers to copy the install command.
4. Select OpenCode in the AI Chat and send a message.

## Features

- Runs `opencode run` with your message in the open folder, and streams the output into the chat.
- Uses the model name you type in the chat, passed with `--model`.
- The agent log is shown if the command fails.

## Commands and shortcuts

| Command | Where |
| --- | --- |
| Chat: Configure OpenCode… | Command palette. No default shortcut. |

## Requirements

- The Agent Runtime mod and the AI Chat mod.
- The `opencode` CLI on your PATH, with a provider and key already set up in it.
- Permissions: `process` and `open-external`.
