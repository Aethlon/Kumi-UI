# Code input

Monospace code/token field with pattern validation and a one-tap copy button.

## Installation

```bash
npx shadcn@latest add @kumi/code-input
```

## Usage

```tsx
import { CodeInput } from "@kumi/ui/code-input"

export default function CodeInputDemo() {
  return <CodeInput label="API token" required hint="Stored encrypted. Tap copy to reuse it." />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `copyable` | boolean | `true` | Show the copy-to-clipboard button. |
| `pattern` / `patternError` | string | — | RegExp source + custom mismatch message. |
| `onValueChange` | `(value: string) => void` | — | Raw value per keystroke. |
| `onCopy` | `() => void` | — | Fires after a successful clipboard write. |
| `label` / `hint` / `error` | string | — | Label, `aria-describedby` hint, controlled error. |
| `size` | `"default" \| "sm"` | `"default"` | Field scale. |

Native attributes are forwarded to the underlying control. `className` merges onto the root wrapper; `inputClassName` merges onto the input (input variants only).

## Accessibility

- The visible label is linked with `htmlFor`/`id`; the value renders in the dotmatrix (mono) face, and the copy button is a real button with an icon that swaps to a check for two seconds after a successful write.
- Invalid state uses `aria-invalid` plus a text message with `role="alert"` — never colour alone.
- Focus-visible rings stay visible on every interactive element; transitions are eased tweens (`--ease-snappy`) and collapse under `prefers-reduced-motion`.

## Motion

- Hover/focus transitions use `duration-200` with `var(--ease-snappy)`; pop-in uses the token `s02-pop-in` keyframe.
- No layout shift on state change beyond the hint/error line the consumer opts into.

## When to use

- API keys, coupon codes, invite codes and verification tokens users need to copy.

## When not to use

- Passwords/secrets needing masking — use PasswordInput. Multi-line code belongs in a textarea/editor.
- Without a visible label — placeholder text is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
