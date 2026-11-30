## What it does

Shared plumbing for the Git mods. It runs `git` commands, reads the repository status, watches the folder for changes and provides diff helpers. It has no views or commands of its own.

## What depends on it

- Source Control (Git)
- Git Decorations
- Git Graph
- Commit Assistant

## If you turn it off

The mods above depend on it, so turning it off turns them off too. It does not change files by itself.

## Requirements

- The `git` command installed on this machine. If it is not found, Git Core reports itself as unavailable and the mods that use it do nothing.
- Permission to run processes (to call `git`) and to read files (to watch the folder for changes).
