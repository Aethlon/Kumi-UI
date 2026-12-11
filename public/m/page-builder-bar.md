# Page builder bar

The top toolbar for a visual page builder: page title and save status on the left, a Desktop/Tablet/Mobile device toggle, undo/redo and a zoom select in the centre, and a Preview switch with the primary Publish action on the right.

## Installation

```bash
npx shadcn@latest add @kumi/page-builder-bar
```

## Usage

```tsx
import { PageBuilderBar } from "@kumi/ui/page-builder-bar"

export default function Demo() {
  return <PageBuilderBar title="Spring launch" canUndo onPublish={() => save()} />
}
```

Each control can be controlled or left to the bar's own state:

```tsx
<PageBuilderBar
  device={device}
  onDeviceChange={setDevice}
  zoom={zoom}
  onZoomChange={setZoom}
  preview={preview}
  onPreviewChange={setPreview}
  publishState={publishState}
  onPublishStateChange={setPublishState}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Untitled page"` | Page title; truncates instead of overflowing |
| `device` / `defaultDevice` | `"desktop" \| "tablet" \| "mobile"` | `"desktop"` | Preview device segment |
| `onDeviceChange` | `(device) => void` | — | Device selection callback |
| `zoom` / `defaultZoom` | `50 \| 75 \| 100 \| 150` | `100` | Canvas zoom percent |
| `onZoomChange` | `(zoom) => void` | — | Zoom selection callback |
| `canUndo` / `canRedo` | boolean | `false` | Enable the undo/redo icon buttons |
| `onUndo` / `onRedo` | callbacks | — | History callbacks |
| `preview` / `defaultPreview` | boolean | `false` | Preview-mode switch |
| `onPreviewChange` | `(preview) => void` | — | Preview toggle callback |
| `publishState` / `defaultPublishState` | `"idle" \| "publishing" \| "published"` | `"idle"` | Publish lifecycle; uncontrolled bars cycle `idle → publishing → published` after `publishDelayMs` |
| `onPublish` / `onPublishStateChange` | callbacks | — | Publish callbacks |
| `publishDelayMs` | number | `1200` | Time spent in `publishing` |
| `saveState` / `defaultSaveState` | `"saved" \| "saving" \| "unsaved" \| "error"` | `"saved"` | Dotmatrix save status |
| `savedAt` | string | `"12:04"` | Time shown beside a saved status |
| `variant` / `size` | cva variants | `"default"` | Bar chrome: `"default" \| "plain"`, `"default" \| "sm"` |

## Accessibility

- `role="toolbar"` with an aria-label; the device toggle is a labelled toggle group, zoom is a labelled select, and the Preview switch is labelled by its `previewLabel`.
- Undo, redo and device controls are icon buttons with `aria-label`s; undo/redo disable from `canUndo`/`canRedo`.
- Save status and the publish button announce changes politely (`aria-live`); the publishing spinner collapses under `prefers-reduced-motion`.
- The bar wraps on narrow screens — at 390px the title truncates and the clusters stack without causing page overflow.

## When to use

- Visual page/site builders and editor shells that need device preview, zoom, history, preview mode and publishing in one sticky top bar.

## When not to use

- General app navigation — use the app shell or navbar. Canvas drawing tools — use `canvas-toolbar`.

## Interaction

The example runs a deterministic editing loop every 2.6s — edit, saving, preview on — and hands over permanently on the first interaction. Save-state dots tween color beside their printed labels, and publish state changes pop their label in.
