## What it does

A shared library for the agent mods. It has no chat, terminal or other interface of its own. The agent mods (Claude, Codex, Gemini, Grok, OpenCode, Cline, Ollama, Custom Agent Commands) and the AI Chat depend on it, so it turns on automatically with them.

## Features

- Turns a short description of a vendor CLI and/or HTTP API into the agent object the chat uses.
- Finds installed CLIs on your PATH and reports whether each agent is ready.
- Runs CLI agents as child processes in your open folder and cleans terminal escape codes from their output.
- Makes streamed API requests through `/usr/bin/curl`, so the key is never placed on a command line and the web view does not touch the network.
- Stores API keys in the macOS Keychain, and can read a key from your login shell's environment variables.
- Provides the "Configure" menu agents share: choose CLI or API mode, set or remove a key, open the key page, copy an install command.
- Lists the agent providers other mods contribute, loading each one only when needed.

## Commands and shortcuts

None. It adds no commands, views or settings.

## Requirements

- No dependencies and no permissions of its own. The agent mods that use it declare the `process` permission, and their commands run under it.
- You normally do not need to enable it yourself; it is only useful for mod authors building a new agent.
