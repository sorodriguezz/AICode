## What it does

Find and replace text across the open folder, as in a typical code editor's Search view. Searches respect `.gitignore` by default and can be limited with include and exclude patterns.

## Getting started

1. Open a folder.
2. Press `mod+shift+f` to open Search. A single-line selection in the editor is used as the query.
3. Type your query. Optionally add files to include or exclude, such as `*.ts, src/**`.
4. To replace, press `mod+shift+h` and type the replacement.

## Features

- Match case, match whole word and regular expression toggles.
- Files to include and files to exclude fields, and a toggle for ignore files such as `.gitignore`.
- Replace in open editors changes the buffer, which you can undo and which stays unsaved. Files that are not open are changed on disk.
- Find in Folder… restricts the search to a folder.

## Commands and shortcuts

| Command | Shortcut |
| --- | --- |
| Find in Files | `mod+shift+f` (view) |
| Replace in Files | `mod+shift+h` |
| Find in Folder… | |

## Requirements

Needs file read and write permission, since replacing can write to files. It shows in the sidebar, so the Primary Side Bar mod must be on.
