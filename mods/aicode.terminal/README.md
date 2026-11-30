## What it does

Adds integrated terminals to the bottom panel, each backed by a real shell process (PTY) and rendered with xterm.js. Terminals can be split into nested rows and columns, dragged to new positions and rearranged with layout presets. A shell only starts when you open a terminal.

## Features

- Several terminals in a tab list, each with its own name that you can rename.
- Splits in any direction (right, below, above, left) and a new terminal below the whole group.
- Move Pane and Arrange Panes: equal columns, equal rows, grid, or one wide or tall pane next to the rest. Split sizes are resizable.
- Pick a shell profile when creating a terminal (the shells found on your system, with the default marked).
- Cmd-click (Ctrl-click on Windows and Linux) opens URLs, and opens file paths that exist, with optional line and column.
- Drop files onto a terminal to paste their quoted paths.
- Run the selected editor text, or the current line, in the active terminal.
- Terminal colors follow the current theme.
- Provides an API other mods use to open terminals, send text, read recent output and mark tabs. Terminal AI uses it.

## Commands and shortcuts

| Command | Shortcut |
| --- | --- |
| Toggle Terminal | Ctrl+` |
| Create New Terminal | Ctrl+Shift+` |
| Split Terminal | Cmd+\\ on macOS, Ctrl+Shift+5 elsewhere (while a terminal has focus) |

Other palette commands, all under the Terminal category: Create New Terminal (With Profile), Split Terminal Down, Up and Left, New Terminal Below Entire Group, Move Pane, Arrange Panes, Focus Terminal, Focus Next Terminal, Focus Previous Terminal, Rename, Kill the Active Terminal, Kill All Terminals, Clear, Run Selected Text in Active Terminal.

On macOS, Cmd+K clears the terminal, Cmd+Left, Cmd+Right and Cmd+Backspace edit the line, and Option+Left and Right jump by word.

## Settings

- `fontSize`: font size of terminals (default 12).

## Requirements

- Needs the Bottom Panel mod (`aicode.bottom-panel`).
- Permissions: `pty` to run shells, `fs:read` to check that paths printed in the terminal exist, and `open-external` to open links in your browser.
- Ships its own copy of xterm.js, so nothing needs installing.
