# Loading Overlay

A spinner blocker that covers a panel while content loads, announced as a busy status. Wrap it in a `relative` parent.

## When to use

- Use it for panel-level loads where the area should not be interactive.
- Do not use it for the whole app boot — a skeleton or the app shell loader reads better.

## Usage

```tsx
import { LoadingOverlay } from "@kumi/ui/loading-overlay"

<div className="relative">
  <LoadingOverlay open={loading} label="Loading runs" description="Fetching the lane…" />
</div>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Loading"` | Visible and announced status text |
| `description` | `ReactNode` | — | Supporting copy under the label |
| `open` | `boolean` | `true` | Render the blocker or nothing |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `"default"` / `"md"` | Quiet leaves the backdrop transparent |
| `className` | `string` | — | Merged after the variant classes |

## Variants

- `quiet` — transparent backdrop; use when the panel behind already reads as pending.
- `sm` — smaller spinner and tighter gap for compact tiles.

## Accessibility

- `role="status"` with `aria-live="polite"` and `aria-busy="true"`; the spinner glyph itself is `aria-hidden` so the label is announced once.
- The spin collapses to a static glyph under `prefers-reduced-motion` (handled by the motion tokens).
- The backdrop blocks pointer interaction over the panel while open.

## Do / Don't

- Do pair it with skeleton rows behind so layout does not jump.
- Don't leave it open indefinitely — always resolve `open` from real loading state.
