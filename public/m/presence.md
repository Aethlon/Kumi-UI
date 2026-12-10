# Presence

Mount/unmount animation state machine: toggles a child in with an enter tween and out with an exit tween before unmounting it.

## Installation

```tsx
import { Presence } from "@kumi/ui/presence"
```

## Usage

```tsx
<Presence present={open} effect="slide">
  <div>Panel</div>
</Presence>

// or render-prop:
<Presence present={open}>{(phase) => <div data-phase={phase}>Panel</div>}</Presence>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `present` | boolean | - | Whether the child is present |
| `effect` | `"fade" \| "slide" \| "scale" \| "none"` | `"fade"` | Tween character |
| `initial` | boolean | `true` | Animate on first mount |
| `duration` | number | `200` | Enter tween ms |
| `exitDuration` | number | `duration / 1.5` | Exit-only override ms (exit is faster than enter) |
| `keepMounted` | boolean | `false` | Stay mounted with `exited` phase after exit |
| `onEnterComplete` / `onExitComplete` | `() => void` | - | Phase completion callbacks |
| `children` | node or `(phase) => node` | - | Single element is cloned with `data-presence-state` |

## A11y

- Content is unmounted after exit by default, removing it from the accessibility tree. With `keepMounted`, exited content is marked `aria-hidden`.
- Enter decelerates on `--ease-smooth`; exit accelerates on `--ease-exit` and runs ~1.5x faster. Re-toggling mid-animation cancels the pending phase and restarts cleanly.
- `prefers-reduced-motion` collapses durations to 0ms.
- Pair with Focus Scope for modal panels so focus is managed separately.

## Do / Don't

- Do use for toasts, popovers, and banners that close in place.
- Don't use it to permanently hide content that must stay in the a11y tree; use `keepMounted` plus `aria-hidden` intentionally.
