## What it does

Lets you open a folder and work with its files from a file tree in the sidebar. You can create, rename, delete, cut, copy, paste and drag files and folders, and optionally show a list of open editors above the tree.

## Getting started

1. Run **Open Folder…** (`mod+k mod+o`) from the command palette.
2. Open the Explorer with `mod+shift+e`.
3. Right-click or use the commands below to manage files.

## Commands and shortcuts

| Command | Shortcut |
| --- | --- |
| Open Folder… | `mod+k mod+o` |
| Close Folder | |
| New File… / New Folder… | |
| Refresh Explorer | |
| Collapse Folders in Explorer | |
| Reveal Active File in Explorer | |
| Focus on Folders View | `mod+shift+e` (view) |
| Reveal Active File in Finder | `alt+mod+r` |
| Copy Path of Active File | |
| Copy Relative Path of Active File | |
| Toggle Open Editors View | |

## Settings

- `autoReveal` (default on): select the active editor's file in the tree.
- `confirmDelete` (default on): ask before moving files to the Trash.
- `confirmDragAndDrop` (default on): ask before moving files by dragging.
- `exclude`: names hidden from the tree, comma separated. Default: `.git, .svn, .hg, CVS, .DS_Store, Thumbs.db`.
- `showOpenEditors` (default off): show the Open Editors section above the folder.

## Requirements

Needs file read and write permission to list the folder and change files. It shows in the sidebar, so the Primary Side Bar mod must be on. Git Decorations adds status badges and colors to this tree when it is on.
