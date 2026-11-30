## What it does

Adds file icon themes. The icons appear for files and folders in the explorer, tabs, quick open, search, source control and chat. The Auto theme looks at the root of the folder you opened and picks the framework icon pack that fits.

## Getting started

1. Turn the mod on.
2. Run "Preferences: File Icon Theme" from the command palette.
3. Choose a theme from the list.

## Icon themes (13)

- Seti (Visual Studio Code)
- VS Code Icons (general pack)
- VS Code Icons, Auto (by project)
- VS Code Icons packs for Angular, React, Next.js, Vue / Nuxt, NestJS, Bun, Spring Boot, .NET, FastAPI, Django and Laravel

## How Auto works

While Auto is the selected icon theme, each window reads only the root of its folder (the file listing and a few small manifests) and chooses a pack. Signals include `.sln` or `.csproj` files, `pom.xml` or Gradle files that use Spring Boot, `artisan` or `laravel/framework`, `manage.py`, `fastapi` or `django` in Python dependency files, `angular.json`, `nest-cli.json`, and dependencies in `package.json` such as `next`, `vue`, `react`. It also checks for Bun lock files and config. When nothing is recognized it uses the general VS Code Icons pack.

## Requirements

- Permission `fs:read`, used by Auto to read the folder root. The mod activates when a folder is opened.

## Notes

Icons come from Seti (VS Code's theme-seti) and vscode-icons, both MIT licensed. See the NOTICE.md in the mod folder.
