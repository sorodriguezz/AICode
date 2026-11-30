## What it does

Lets you use any program that takes a message and prints an answer (for example aider, llm, or a script of your own) as an agent in the AI Chat. Each entry you define becomes its own agent in the chat's agent picker.

## Getting started

1. Turn on this mod (it needs the Agent Runtime mod).
2. Run **Chat: Add a Custom Agent Command…** from the command palette.
3. Enter a name, then the command line, for example `aider --message {prompt}`.
4. Reload the window when asked, then select your agent in the AI Chat.

## Features

- `{prompt}` in the arguments is replaced by your message (with its context). `{model}` is replaced by the model typed in the chat.
- If you give no arguments, the message is passed as the only argument.
- The program runs in your open folder and its output streams into the chat.
- Each agent appears with the program name as its label. If the program is not found, the chat tells you it is not installed or not on your PATH.
- Commands saved in the older AI Chat setting are copied over automatically on first load.

## Commands and shortcuts

| Command | What it does |
| --- | --- |
| Chat: Add a Custom Agent Command… | Prompts for a name and command line and saves it. |
| Chat: Edit Custom Agent Commands | Opens Settings so you can edit the list. |

## Settings

- `commands`: a list, one agent per entry, in the form `{ "id", "name", "program", "args": ["--message", "{prompt}"] }`.

## Requirements

- Agent Runtime mod and the AI Chat mod.
- The program you configure, installed and on your PATH.
- Permission: `process`, to run that program.
