# Email input

Email field with validation, status icon and linked label, hint and error text. Built on the shared Input/InputGroup primitives with semantic tokens only.

## Installation

```bash
npx shadcn@latest add @kumi/email-input
```

## Usage

```tsx
import { EmailInput } from "@kumi/ui/email-input"

export default function EmailInputDemo() {
  return <EmailInput label="Email" required hint="We only use this for sign-in and receipts." />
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
- The root carries `data-state="idle | valid | invalid"`; the rose required mark pairs with visually-hidden "(required)" text, and the emerald/rose status icon always sits beside a printed hint or error.
- Hint and error swap through a staged `grid-rows 0fr -> 1fr` reveal with an `s02-pop-in` entrance; the input is a 44px touch target. The example autoplays a calm 2.6s valid-address cycle, pauses on hover/focus, and hands over permanently on first interaction.

## Motion

- Hover/focus background transitions use `duration-200` with `var(--ease-snappy)`; the valid-state icon uses the token `s02-pop-in` keyframe.
- No layout shift on state change beyond the hint/error line the consumer opts into.

## When to use

- Sign-in, account, checkout and notification preference forms.
- Pair with the built-in label/hint/error wiring, or wrap in a Field — not both.

## When not to use

- Free-form contact notes or usernames — use a plain Input.
- Without a visible label — the placeholder is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
