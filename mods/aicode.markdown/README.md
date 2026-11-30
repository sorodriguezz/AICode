## What it does

Previews Markdown files, like VS Code. The preview updates as you type and scrolls with the editor. The breadcrumbs show the headings above the cursor, and the mod adds a few Markdown snippets. Raw HTML in the file is shown as text and never run.

## Getting started

1. Open a `.md` file.
2. Press `mod+k v` to open the preview to the side, or `mod+shift+v` to open it as a preview.
3. Use the preview buttons in the tab bar, or "Reopen Editor With… → Markdown Preview".

## Commands and shortcuts

| Command | Keybinding |
|---|---|
| Open Preview to the Side | `mod+k v` |
| Open Preview | `mod+shift+v` |
| Toggle Maximized Preview | none |
| Show Source | none |

The commands are listed under "Markdown" in the command palette. Maximize lets the side preview fill the whole editor area.

## What the preview renders

- Headings, paragraphs, nested lists, task lists (read-only checkboxes), quotes, fenced and indented code, tables and rules.
- Code spans, emphasis, strikethrough, links and autolinks.
- Images appear as a labeled placeholder with the alt text, not as the picture.

## Snippets

Code block, Link, Table and Task.

## Requirements

- Permission `open-external`, used to open links from the preview.
- The mod loads when a Markdown file is opened or one of its preview commands runs.
