## What it does

Gives the window softer shapes. Tabs become pills, corners are rounded, tooltips are drawn in your theme's colors, and the editor cursor becomes a bit wider with a smooth blink.

This mod contains only configuration defaults, no code and no CSS.

## What changes on screen

| Setting | Value set by this mod |
|---|---|
| `workbench.tabs.shape` | `pill` |
| `workbench.cornerRadius` | `12` |
| `workbench.tooltips.style` | `custom` (tooltips use your theme's colors) |
| `editor.cursorWidth` | `2` |
| `editor.cursorBlinking` | `expand` |

## Customizing and reverting

- These are defaults only. If you set any of these keys in your own settings, your value wins.
- To undo one change, set that setting back to a different value in your settings.
- To undo everything, turn the mod off.

## Notes

Fluid Motion also sets `editor.cursorBlinking` (to `smooth`). If both mods are on, the setting can only have one value, so check which one applies, or set it yourself.
