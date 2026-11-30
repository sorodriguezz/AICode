## What it does

Git for the open folder: see changes, stage and commit them, switch branches, and fetch, pull and push. It uses the `git` installed on your machine and does not talk to any hosting service.

## Getting started

1. Open a folder that is a Git repository, or run **Git: Initialize Repository**.
2. Open Source Control with `ctrl+shift+g`.
3. Stage files, write a message and commit.

## Features

- Changes grouped as Merge Changes, Staged Changes and Changes, with stage, unstage and discard actions.
- Commit, Commit Staged, Commit All, Undo Last Commit, and Commit & Sync.
- Branches: checkout, create (also from a ref), rename, delete, publish, merge and rebase.
- Remotes: fetch (also prune and all remotes), pull (also rebase or from a chosen remote), push (also to a chosen remote), clone, add and remove remote.
- Stashes: stash (including untracked or staged only), apply, pop, drop, drop all and view.
- Tags: create, delete, delete remote tag and push tags.
- Status bar shows the current branch, a sync button, and who last changed the line under the cursor.
- Clone and Initialize Repository for folders without one.

## Commands and shortcuts

Commands are in the **Git** category of the command palette. The Source Control view opens with `ctrl+shift+g`.

## Settings

- `remoteTimeout` (default 120): maximum seconds for fetch, pull, push and clone before the operation is stopped (10 to 3600). Reload the window after changing it.

## Requirements

- The `git` command installed on this machine.
- The Git Core mod, which this mod depends on.
- Permission to run processes and read and write files.
