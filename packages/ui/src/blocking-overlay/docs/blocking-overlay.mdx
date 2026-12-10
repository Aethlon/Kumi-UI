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

- `role="alertdialog"` with `aria-modal="true"`, labelled by the title and described by the description.
- Actions are real buttons with visible focus rings; the X (when enabled) carries an accessible name.
- Backdrop and card enter with eased tweens that collapse under `prefers-reduced-motion`.

## Do / Don't

- Do resolve `open` from the real condition (connection state, session validity).
- Don't set `dismissible` on a blocker the user cannot actually bypass.
