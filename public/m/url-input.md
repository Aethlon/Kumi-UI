# URL input

URL field that validates http(s) addresses and extracts the host for readouts. Built on the shared Input/InputGroup primitives with semantic tokens only.

## Installation

```bash
npx shadcn@latest add @kumi/url-input
```

## Usage

```tsx
import { UrlInput } from "@kumi/ui/url-input"

export default function UrlInputDemo() {
  return <UrlInput label="Website" hint="Include the protocol — https:// works best." />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | — | Visible label linked to the control via `htmlFor`. |
| `hint` | string | — | Helper text referenced by `aria-describedby`. |
| `error` | string | — | Controlled error; wins over built-in validation, sets `aria-invalid`. |
| `required` | boolean | `false` | Native `required`, plus an empty-value message after blur. |
| `size` | `"default" | "sm"` | `"default"` | Field scale. |
| `inputClassName` | string | — | Extra classes on the underlying input. |
| `onValueChange` | `(value: string) => void` | — | Fires on every keystroke with the raw value. |

Native input attributes (`id`, `name`, `disabled`, `placeholder`, `autoComplete`, event handlers) are forwarded to the input element. `className` merges onto the root wrapper.

## Accessibility

- The visible `label` is linked with `htmlFor`/`id`; `hint` and `error` are wired through `aria-describedby`.
- Invalid state uses `aria-invalid` plus a text message with `role="alert"` — never colour alone. A warning/valid icon reinforces the state.
- Validation messages appear after blur (when the field is touched) so typing is never interrupted; a controlled `error` shows immediately.
- Focus-visible rings come from the Input primitive; transitions are eased tweens (`--ease-snappy`) and collapse under `prefers-reduced-motion`.

## Motion

- Hover/focus background transitions use `duration-200` with `var(--ease-snappy)`; the valid/error icons pop in with the token `s02-pop-in` keyframe on every state change.
- The hint/error line reveals with a staged `grid-template-rows: 0fr → 1fr` + opacity tween (`--ease-smooth`, 200ms) instead of snapping in.
- Entering the error state shakes the field exactly once (≤4px, ~200ms, never loops; skipped under reduced motion). The field itself is a 44px touch target on small screens.
- The example is a living demo: a deterministic ~2.6s loop through empty → invalid → valid states that pauses on hover/focus, hands over permanently on the first keystroke, and stays static under reduced motion.

## When to use

- Profile links, webhook endpoints, canonical URLs and callback URLs.
- Pair with the built-in label/hint/error wiring, or wrap in a Field — not both.

## When not to use

- Relative paths or bare domains without a protocol — normalise before validating.
- Without a visible label — the placeholder is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
