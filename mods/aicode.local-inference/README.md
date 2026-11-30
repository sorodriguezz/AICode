## What it does

A shared engine that runs language models on your own machine for code completion ghost text and commit messages. Other mods (Code Completion (Local), the commit assistant) call it; on its own it adds no editor feature. By default it manages llama.cpp itself, so there is nothing to install. It can instead talk to an Ollama server or any OpenAI-compatible server.

## What gets downloaded

Nothing is downloaded until a model is first needed. The mod then asks first, showing the size ("Download now, only once?").

- **Engine** (built-in provider): the llama.cpp `llama-server` release for your system, about 30-45 MB, from `github.com/ggml-org/llama.cpp/releases`. The version is set by `engineVersion`.
- **Models**: GGUF files from Hugging Face. A code model and a small commit-message model, from about 0.5 GB to 8 GB each depending on the choice.
- Files are stored in the mod's own storage folder, in `engine/` and `models/`. **Show Models Folder** opens it.
- Downloads need the network once. After that, suggestions are generated locally.

## Hardware

With the built-in provider, the mod checks your hardware once. On Apple silicon it uses Metal. On Windows and Linux it uses the Vulkan build when it finds a dedicated GPU (NVIDIA, AMD, Intel Arc), otherwise the CPU, and falls back to the CPU if the GPU build fails. The `auto` model choice scales with it: from 0.5B under 8 GB of RAM up to Qwen2.5-Coder 7B on a GPU with 10 GB or more.

## Privacy

The built-in engine runs as `llama-server` bound to `127.0.0.1` on a random port. Your code is sent only to that local process. With Ollama or OpenAI-compatible providers it is sent to the `endpoint` you set (default `127.0.0.1`), so a remote endpoint would receive it. The engine stops after idle minutes to free memory.

## Commands

All under Local Inference, with no default shortcuts: Choose Model…, Download the Chosen Models, Stop the Built-in Engine, Show Models Folder, Local Inference Menu (also opened from the status bar icon).

## Settings

- `provider`: `builtin`, `ollama` or `openai`.
- `builtinCodeModel`, `builtinCommitModel`: model choice, `auto` by default.
- `engineBackend`: `auto`, `cpu` or `vulkan` (Windows and Linux).
- `gpu`, `threads`, `contextSize` (8192), `idleMinutes` (5): engine tuning.
- `endpoint`, `codeModel`, `commitModel`, `fimFormat`, `keepAlive`: for Ollama and OpenAI-compatible servers.

## Requirements

- Permissions: `network` (downloads and local servers), `process` (run the engine), `fs:read` and `fs:write` (store models), `open-external`.
- Ollama or an OpenAI-compatible server only if you pick those providers.
