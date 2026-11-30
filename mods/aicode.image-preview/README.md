## What it does

Opens image files as images instead of code. It supports PNG, JPEG, GIF, WebP, AVIF, BMP, ICO, TIFF and SVG. You can zoom, pan, fit the image to the window, and see its size in pixels and on disk in the status bar. The view reloads when the file changes.

## Features

- Zoom with the buttons, ⌘ + scroll, pinch, click (zoom in) and ⌥-click (zoom out).
- Drag to pan. Zoom to fit or show actual size.
- Backgrounds for transparency: checkerboard, dark, light or the editor color.
- Sharp pixels when zoomed past 200%.
- The status bar shows the size and the zoom. Click the zoom to see presets (25% to 1600%).
- SVG keeps its code one click away, and its preview follows the code as you type.

## Commands and shortcuts

All under "Image Preview" in the command palette, with no global keybindings: Zoom In, Zoom Out, Zoom to Fit, Actual Size (100%), Change Background, Open Source, Open Image Preview.

With the image focused, these keys work: `+` zoom in, `-` zoom out, `0` fit, `1` actual size, `B` change background.

## Settings

| Setting | Default | Meaning |
|---|---|---|
| `background` | `checkerboard` | `checkerboard`, `dark`, `light` or `editor`: what shows behind transparent parts |
| `pixelated` | on | Sharp pixels instead of smoothing when zoomed past 200% |
| `fitUpscale` | off | Zoom to Fit also enlarges images smaller than the editor (off: they open at 100%) |

## Requirements

- Permissions: `fs:read` to read image files, and `open-external`.
- To see an SVG's code, use Open Source or "Reopen Editor With… → Text Editor".
