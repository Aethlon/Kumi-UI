# Blocking Overlay

A modal blocker message that covers a panel until the caller resolves the condition. Wrap it in a `relative` parent (or fix it to the viewport with `className`).

## When to use

- Use it when work genuinely cannot continue (offline runner, expired session, maintenance).
- Do not use it for dismissible notices — use a banner or toast instead.

## Usage

```tsx
import { BlockingOverlay } from "@kumi/ui/blocking-overlay"

<div className="relative">
  <BlockingOverlay
    variant="warning"
    title="Runner unreachable"
    description="New runs pause until the runner reconnects."
    actionLabel="Retry connection"
    onAction={retry}
    secondaryLabel="Open runbook"
    onSecondary={openRunbook}
  />
</div>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Blocker heading (also the dialog label) |
| `description` | `ReactNode` | — | Blocker body copy |
| `actionLabel` / `onAction` | `string` / `() => void` | — | Primary button; does not auto-dismiss — toggle `open` in the callback |
| `secondaryLabel` / `onSecondary` | `string` / `() => void` | — | Outlined secondary button |
| `dismissible` / `closeLabel` / `onDismiss` | `boolean` / `string` / `() => void` | `false` / `"Dismiss blocker"` | Opt-in X dismiss (off: the blocker blocks) |
| `open` | `boolean` | `true` | Render the blocker or nothing |
| `variant` / `size` | `"default" \| "warning" \| "destructive"` / `"sm" \| "md"` | `"default"` / `"md"` | Tone edge and icon; destructive also restyles the primary button |
| `className` | `string` | — | Merged after the variant classes |

## Variants

- `warning` — amber edge and alert icon for recoverable pauses.
- `destructive` — rose edge, octagon icon and destructive primary button for hard stops.

## Accessibility

- Base UI modal `alertdialog`: `aria-modal="true"`, labelled by the title and described by the description, with focus trapped while open and restored when it closes.
- Actions are real buttons with visible focus rings; the close button (when `dismissible`) has an accessible name and a 44px touch target on mobile.
- `Escape` is ignored while the blocker is non-dismissible, and backdrop presses never dismiss it. Enable `dismissible` to allow the X and `Escape` to close it.
- The backdrop fades with `s02-overlay-in/out` and the panel stages with `s02-dialog-in/out` from `data-open` / `data-closed`; `prefers-reduced-motion` collapses both to the end state.
- At 390px the card is capped to the panel width, scrolls internally and never overflows horizontally.

## Do / Don't

- Do resolve `open` from the real condition (connection state, session validity).
- Don't set `dismissible` on a blocker the user cannot actually bypass.
