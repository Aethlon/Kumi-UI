# Upload Queue

Per-file upload list: file glyph by type, size, status badge, determinate progress, and remove / cancel / retry actions. Fully controlled — the component owns no timers.

## Install

```tsx
import { UploadQueue } from "@kumi/ui/upload-queue"
```

Registry dependencies: `badge`, `button`, `progress` (plus `@phosphor-icons/react` for file glyphs).

## Usage

```tsx
<UploadQueue
  items={[
    { id: "1", name: "hero.png", size: 840_000, progress: 62, status: "uploading" },
    { id: "2", name: "notes.pdf", progress: 100, status: "complete" },
  ]}
  onRemove={(item) => remove(item.id)}
  onCancel={(item) => abort(item.id)}
  onRetry={(item) => restart(item.id)}
/>
```

## When to use

- Use when users queue several files and may remove, cancel, or retry individual ones.
- Drive `items` from your upload state (progress events update `progress`/`status`); this component only renders.
- Use `UploadProgress` instead for a single overall batch bar.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `UploadQueueItem[]` | — | `{ id, name, size?, progress?, status?, detail?, error? }` per file |
| `onRemove` | `(item) => void` | — | Remove action (queued, complete, error rows) |
| `onCancel` | `(item) => void` | — | Cancel action (uploading, paused rows) |
| `onRetry` | `(item) => void` | — | Retry action (error, paused rows) |
| `emptyLabel` | `string` | `"No files queued yet."` | Empty-state copy |
| `size` | `"sm" \| "default"` | `"default"` | Row padding / text size |
| `className` | `string` | — | Merged after the variant classes |

Statuses: `"queued" | "uploading" | "paused" | "complete" | "error"`. When omitted, status derives from progress (100 → complete, otherwise queued). Byte sizes passed as numbers are formatted (B/KB/MB); strings render as-is.

Actions render only when their handler is provided and the row's status allows them.

## Accessibility

- Each transferring row exposes a labelled progressbar (`Upload progress for <name>`) plus a visible percent readout.
- Remove, cancel, and retry are native icon buttons with file-specific `aria-label`s and visible focus rings.
- Status is text (badge), never colour alone. Progress motion collapses under `prefers-reduced-motion` via the shared tokens.

## Do / Don't

- Do update `progress` from real transfer events; keep the example timer pattern in your app state, not in a fork of this component.
- Don't cancel without aborting the underlying request in `onCancel`.

## Micro-interactions

- Rows enter with a fade, the status badge pops on change, a completed row draws its check (`s02-check-pop`), and an errored row shakes exactly once (≤4px, ~200ms — never loops, skipped under reduced motion). Per-file progress fills transition via the shared Progress indicator. Row actions are 44px targets with press polish.
- Holding a row for 500ms (filling brand bar; drift/Escape cancels) *reveals* its Remove/Cancel/Retry actions — the visible buttons stay the primary controls, and Shift+F10 on a focused row action reveals from the keyboard. The hold itself never removes or cancels.
- The example is a living demo: four deterministic queue snapshots cycle every 650ms (~2.6s loop), pausing on hover/focus and handing over permanently on the first interaction — remove/cancel/retry then act on your own list; no loop under reduced motion.
