## What it does

Installs an `aicode` command for your terminal, like `code` for VS Code. It opens folders and files in AICode from the command line.

## Getting started

1. Leave the mod on. At startup it installs the command in a folder on your PATH that needs no password.
2. In a terminal, type `aicode .` to open the current folder. On Windows, open a new terminal first.
3. Run `aicode --help` for the options.

## Features

- `aicode .` opens the folder, `aicode -g file:12` goes to a line, `aicode -d a b` opens a diff, and `aicode -w` waits for the file to close, so it can be git's editor.
- Keeps the command up to date if AICode moved.
- If only `/usr/local/bin` is left (macOS), AICode asks once before installing.
- It will not replace an `aicode` command from another program.

## Commands and shortcuts

| Command | Shortcut |
| --- | --- |
| Shell Command: Install 'aicode' Command in PATH | |
| Shell Command: Uninstall 'aicode' Command from PATH | |
| Shell Command: Where Is the 'aicode' Command? | |

## Settings

- `autoInstall` (default on): install and keep the command up to date when AICode starts.

## Requirements

Permission to write files (the command script) and run processes. A password may be requested if the only writable PATH location needs administrator rights.
