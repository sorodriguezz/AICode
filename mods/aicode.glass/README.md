## What it does

Makes the AICode window translucent. The system's frosted glass (macOS vibrancy, Windows Acrylic and Mica) shows through the side bars, activity bar, tabs, editor and panel, tinted with your theme's colors so text never disappears. On Linux there is no system glass, so the window stays opaque and only keeps the tint.

## Features

- Turns on a transparent window with the `sidebar` vibrancy material.
- Sets part opacities: editor 0.72, panel 0.62, side bars, activity bar and tabs 0.5, window 0.4. The title bar and status bar are set to 0.
- Adds a faint grain over the window background.
- Blurs tooltips, context menus and the quick input (command palette and pickers).
- Softens the borders between the side bars, activity bar, panel and editor.

## Commands and shortcuts

No keybindings. All commands are in the command palette under "Glass".

| Command | What it cycles |
|---|---|
| Cycle Acrylic Transparency | `workbench.opacity`: 0.85, 0.7, 1 |
| Cycle See-Through Editor | the editor's part opacity: 0.8, 0.65, 0.92, 1 |
| Cycle Glass Material | `window.vibrancy`: sidebar, underWindowBackground, hudWindow, fullScreenUI, none |

## Settings

This mod adds no settings of its own. It only provides defaults for core settings: `window.transparent`, `window.vibrancy` and `workbench.partOpacity`. Your own values for those settings take precedence over the mod's defaults.

## Reverting

Turn the mod off and the defaults and CSS go away. To keep the mod but make the editor solid again, cycle the editor opacity to 1 or set `window.vibrancy` to `none`.
