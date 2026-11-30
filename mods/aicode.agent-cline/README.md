## What it does

Adds Cline as an agent in the AI Chat. Messages are sent to the `cline` command-line tool in plan mode, so it reads your folder and answers, but does not change files. Cline keeps its own providers and keys, so this mod has no API-key mode.

## Getting started

1. Turn on this mod (it needs the Agent Runtime mod).
2. Install the CLI with `npm install -g cline` and set up its provider in Cline itself.
3. Run **Chat: Configure Cline…** from the command palette. If `cline` is not found, the menu offers to copy the install command.
4. Select Cline in the AI Chat and send a message.

## Features

- Runs `cline` with `--plan`, so it only plans and reads.
- Uses the model name you type in the chat, passed with `--model`.
- Answers stream into the chat; the agent log is shown if the command fails.

## Commands and shortcuts

| Command | Where |
| --- | --- |
| Chat: Configure Cline… | Command palette. No default shortcut. |

## Requirements

- The Agent Runtime mod and the AI Chat mod.
- The `cline` CLI on your PATH, with its own provider and key configured.
- Permissions: `process` (to run the CLI) and `open-external`.
