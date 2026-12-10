# Quick input

Bare, minimal one-line send field — no visible label, no border by default, just an inset arrow button that enables as you type. For quick replies and inline prompts:

| Variant | Purpose | Chrome |
| --- | --- | --- |
| `quick-editor` | Edit-in-place a short value | Bordered row, label slot, Save + Cancel |
| `quick-input` (this) | Bare quick reply / prompt | Borderless, inset send arrow only |
| `quick-bar` | Bottom dock of a chat | Full-width bar with attach + mic + send |

## Installation

```bash
npx shadcn@latest add @kumi/quick-input
```

## Usage

```tsx
import { QuickInput } from "@kumi/ui/quick-input"

export function Demo() {
  return <QuickInput onSend={(text) => reply(text)} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | — | Controlled or uncontrolled |
| `onChange` | `(value) => void` | — | Every keystroke (also `""` after send) |
| `onSend` / `onSubmit` | `(value) => void` | — | Trimmed text on Enter/arrow; clears uncontrolled |
| `label` | `string` | `"Quick message"` | Screen-reader label |
| `variant` / `size` | `default\|boxed` / `sm\|md` | `default` / `md` | `boxed` adds hairline card chrome |

## Accessibility

- Field has a visually-hidden label; send arrow is labelled and disabled (not hidden) when empty.
- Keyboard: `Enter` sends (`enterKeyHint="send"` on mobile keyboards). Focus ring comes from the shared `Input`/`Button` primitives.
- The arrow keeps a 44px touch target on phones.

## Motion

- The send arrow tweens between resting and ready states (opacity, a 0.95 → 1 scale, and brand ink) over 150ms `--ease-snappy`, and depresses to 0.98 while pressed.
- The `boxed` variant eases its border toward `foreground/25` on focus-within; the shell respects the safe-area inset.
- `prefers-reduced-motion` collapses every tween to its end state.

## Do / don't

- Do use inside rows, popovers, and reply threads where a full composer would dominate.
- Don't use where users must choose Save vs Cancel semantics — use `quick-editor`.

## Related

- [`quick-editor`](#/docs/quick-editor) — explicit save/cancel editing.
- [`quick-bar`](#/docs/quick-bar) — full chat dock bar.
