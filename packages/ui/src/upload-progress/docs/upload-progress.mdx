# Upload Progress

Overall upload card: title, percentage, status, determinate bar, and an optional cancel action. Progress is controlled — the component never owns a timer.

## Install

```tsx
import { UploadProgress } from "@kumi/ui/upload-progress"
```

## Usage

```tsx
<UploadProgress
  value={42}
  title="Uploading release assets"
  description="3 of 5 files"
  onCancel={() => abortUpload()}
/>
```

## When to use

- Use for the *overall* progress of a batch; use `UploadQueue` for per-file rows.
- Drive `value` and `status` from your upload state (XHR/fetch progress events, a queue store).
- Do not put timers inside the component or fake progress without a real source.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Overall percent, 0–100 (clamped) |
| `title` | `ReactNode` | `"Uploading files"` | Card title |
| `description` | `ReactNode` | — | Supporting copy, e.g. file counts |
| `status` | `"idle" \| "uploading" \| "paused" \| "complete" \| "error"` | derived from `value` | Status badge; derived as complete at 100, else uploading |
| `onCancel` | `() => void` | — | Shows the cancel button (hidden when complete/error) |
| `cancelLabel` | `string` | `"Cancel upload"` | Accessible name of the cancel button |
| `variant` | `"default" \| "quiet"` | `"default"` | Bordered card or quiet well |
| `size` | `"sm" \| "default"` | `"default"` | Padding and rhythm |
| `children` | `ReactNode` | — | Extra meta row (throughput, ETA) |
| `className` | `string` | — | Merged after the variant classes |

All native `<div>` attributes are forwarded.

## Accessibility

- The bar is a real progressbar (`aria-valuenow` tracks the clamped value, labelled by the title).
- The percent readout is dotmatrix text; status is conveyed by badge text, not colour alone.
- Cancel is a native button with a visible focus ring; progress motion collapses under `prefers-reduced-motion` via the shared tokens.

## Do / Don't

- Do wire `value` to real byte counts when you have them.
- Don't show a cancel button you cannot honour — abort the request in `onCancel`.

## Micro-interactions

- The fill transitions through the shared Progress indicator; the status badge pops on change and Cancel is a 44px press-polished target. On completion the badge tick draws itself (stroke-dashoffset, 250ms `--ease-smooth`); entering the error state shakes the card exactly once (≤4px, ~200ms, never loops). Both end states are identical and instant under reduced motion.
- The example is a living demo: a deterministic ~2.6s loop (0 → 25 → 50 → 75 → 100) that pauses on hover/focus, hands over permanently on the first interaction (including Cancel), cleans up its interval on unmount, and renders a static mid-upload state under reduced motion.
