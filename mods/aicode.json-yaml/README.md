## What it does

Shows where you are in a JSON or YAML file. The breadcrumbs at the top of the editor list the keys down to the cursor, for example `dependencies › react` in a `package.json` or `services › web › ports › 0` in a compose file. Click a crumb to jump to that key.

## Features

- Works for JSON, JSONC and YAML files.
- Updates as the cursor moves. Crumbs show icons for objects, arrays and values.
- Uses light scanners over the text, with no language server.
- Files larger than 2 MB are skipped and show no path.

## Getting started

1. Turn the mod on.
2. Open a `.json`, `.jsonc` or `.yaml` file and click inside it.
3. Read the path in the breadcrumbs.

## Notes

- The mod loads only when a JSON, JSONC or YAML file is opened.
- It has no commands, settings or permissions.
