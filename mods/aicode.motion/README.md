## What it does

Adds smooth animations across the window. Tabs and activity bar icons glide to their new place when they are reordered, opened or closed. Views and editors cross-fade, menus, pickers, hovers, suggestions and the find widget ease in, the caret moves smoothly, and ghost text fades in.

## Getting started

1. Turn the mod on. It starts with the Fluid intensity.
2. Run "Animation Intensity…" from the command palette to pick Subtle, Fluid or Expressive, or run "Cycle Animation Intensity" to step through them.

## Intensities

- **Subtle**: quick fades, almost no movement.
- **Fluid** (default): smooth eased motion everywhere.
- **Expressive**: longer, springier motion, hover lift and a press ripple on buttons.

## Commands and shortcuts

No keybindings. In the command palette, under "Motion":

- Cycle Animation Intensity
- Animation Intensity…

## Settings

| Setting | Default | Meaning |
|---|---|---|
| `intensity` | `fluid` | `subtle`, `fluid` or `expressive` |
| `flipTabs` | on | Tabs glide when reordered, opened or closed |
| `flipActivityBar` | on | Activity bar icons glide when views are added, moved or removed |

The mod also sets these core defaults: `animations` on, `editor.smoothScrolling` on, `editor.cursorBlinking` smooth and `editor.cursorSmoothCaretAnimation` on. Your own settings win over these defaults.

## Turning animations off

With "Toggle Animations" on, or with the system's Reduce motion enabled, nothing moves. Turning the mod off removes its CSS and script.
