# Secret Input

A password field with a reveal toggle and a strength meter (Progress) scored on length, mixed case, digits, and symbols.

## Install

```tsx
import { SecretInput } from "@kumi/ui/secret-input"
```

## When to use

- Use for passwords, passphrases, and API tokens the user creates.
- Do not use for PIN codes (PinInput) or OTP codes (OtpField).

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `showStrength` | boolean (default `true`) | Renders the strength Progress meter |
| `toggleLabel` | string | Overrides "Show secret" / "Hide secret" |
| `onStrengthChange` | `(score: 0-4, label: string) => void` | Weak / Fair / Good / Strong |
| `label` / `hint` / `error` | string | Standard field wiring |
| `size` | `sm \| default \| lg` | Field height |
| (input props) | | `autoComplete` defaults to `new-password` |

## Accessibility

The toggle is a real button with `aria-pressed`; the meter is a labelled progressbar (`role="progressbar"` via Progress). Focus ring and reduced-motion handling follow the shared input frame.

## Do / don't

- Do show the meter while creating a secret; hide it on sign-in forms with `showStrength={false}`.
- Don't log or echo the value; the readout in examples only counts length.
