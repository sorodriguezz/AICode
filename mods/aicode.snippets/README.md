## What it does

Type a short **prefix** and AICode expands it into a full piece of code, like VS Code's snippets. Type `clg` in a JavaScript or TypeScript file, press **Tab** (or **Enter** on the suggestion) and you get `console.log();` with the cursor between the parentheses.

## Using snippets

- Start typing a prefix: matching snippets show in the suggestion list with a snippet icon.
- With **Tab expand** on, pressing **Tab** right after a prefix expands it even when the list is closed.
- Inside an expanded snippet, **Tab** jumps to the next tab stop (`$1`, `$2`…) and `$0` is where the cursor ends.
- **Snippets: Insert Snippet** lists the snippets of the current language and inserts the one you pick.

## Included snippets

| Language | Prefixes |
|---|---|
| JavaScript / TypeScript | `clg`, `clgv`, `cle`, `clw`, `clt`, `imp`, `impd`, `expd`, `af`, `aaf`, `fori`, `forof`, `tryc`, `sto`, `desc`, `it` |
| Python | `pr`, `def`, `ifmain`, `forin` |
| Go | `pl`, `iferr` |
| Rust | `pl` |
| Java | `sout` |
| Markdown | `code`, `link` |
| HTML | `html5` |

Turn them off with the **Include built-in snippets** setting; yours keep working.

## Your own snippets

Run **Snippets: Configure Snippets** and pick a language (a `<language>.json` file) or **New Global Snippets File…** (a `.code-snippets` file with an optional `scope`). The format is VS Code's:

```json
{
  "Print to console": {
    "prefix": "log",
    "body": ["console.log('$1');", "$2"],
    "description": "Log output to console"
  }
}
```

- `$1`, `$2` are tab stops, `$0` the final cursor, `${1:label}` a placeholder.
- Variables such as `$TM_FILENAME`, `$CURRENT_YEAR` and `$CLIPBOARD` work too.
- In a global file add `"scope": "javascript,typescript"` to limit a snippet to those languages.
- A snippet of yours replaces a built-in one with the same prefix.
- Saving the file applies the change right away. **Snippets: Reveal Snippets Folder** shows where they live.

## Commands

**Snippets: Configure Snippets**, **Insert Snippet**, **Toggle Snippets** and **Reveal Snippets Folder**.
