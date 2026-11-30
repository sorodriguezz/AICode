## What it does

Writes Git commit messages for you from the staged diff and your recent commit history. You can get ghost text suggestions as you type in the Source Control message box, or generate a whole message with one command.

## Getting started

1. Make sure Local Inference, Source Control and Git Core are on.
2. Stage some changes in Source Control.
3. Press `mod+alt+m` or click the sparkle button in the message box.
4. Right-click the button, or run **Choose Commit Message Source…**, to change who writes the message.

## Features

- Ghost text in the message box; press `Tab` to accept. Always uses the local model.
- Full message from the local model, or from an installed agent CLI (for example claude, codex or gemini) that is in CLI mode. If the CLI disappears, the local model is used.
- Style follows your repository's recent commits, or can be forced.

## Commands and shortcuts

| Command | Shortcut |
| --- | --- |
| Git: Generate Commit Message | `mod+alt+m` |
| Git: Choose Commit Message Source… | |

## Settings

- `commitInline` (default on): ghost text suggestions in the message box.
- `commitStyle`: `auto` (follow recent commits), `conventional` (feat:, fix:, chore:) or `plain` (short imperative sentence).
- `commitLanguage`: language of generated messages. Empty uses the language of recent commits.
- `debounceMs`: delay before requesting a subject suggestion. 0 is automatic.
- `temperature` (default 0.1): lower is more predictable.
- `commitSource`: `local` or an agent id. Empty asks the first time when an agent CLI is available, otherwise local.
- `commitAgentModel`: model passed to the agent CLI. Empty uses the CLI's default.

## Requirements

Depends on the Local Inference, Source Control (Git) and Git Core mods. The Agent Runtime mod is optional and is needed only to use an agent CLI.
