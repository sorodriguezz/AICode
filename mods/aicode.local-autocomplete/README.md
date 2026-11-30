## What it does

Shows inline ghost-text suggestions as you type in the editor. Press Tab to accept. Suggestions come from a model running on your machine through the Local Inference mod, and use the code around the cursor plus other open files as context.

## Getting started

1. Turn on this mod. It brings in Local Inference as a dependency.
2. Open a file and start typing. The first time, Local Inference offers to download a model that suits your hardware.
3. Accept the download, then wait for the ghost text. Press Tab to accept it.

## Features

- Suggestions appear at the end of a line or before closing brackets and quotes, and can span several lines.
- Context is the code before and after the cursor, plus the start of up to four other open files (imports, types and declarations).
- Repeated suggestions are cached, and a request is cancelled when you keep typing.
- The status bar icon belongs to Local Inference and shows progress and errors.

## Commands and shortcuts

| Command | Shortcut |
| --- | --- |
| Suggest Inline Completion | Alt+\ |
| Toggle Inline Completions | none |

## Settings

- `enabled`: turn suggestions on or off.
- `debounceMs`: wait after the last keystroke. 0 is automatic: 100 ms on a GPU, 250 ms on the CPU.
- `maxTokens` (256) and `maxLatencyMs` (2500): cap the suggestion length and generation time.
- `multiline`: allow several lines, or only the rest of the line.
- `temperature` (0.1): lower is more predictable.
- `maxPrefixChars` (8000), `maxSuffixChars` (2000): code sent before and after the cursor.
- `extraContextChars` (6000): text from other open files. 0 turns it off.
- `disabledLanguages`: comma-separated language ids with no suggestions (default `plaintext,log`).

## Privacy and requirements

- Needs the Local Inference mod. Model, engine, storage and hardware details are on its page.
- Code is sent only to the engine that Local Inference is set to use, which is local unless you point it at another endpoint.
- Model files are large, so the first suggestion waits for the download.
