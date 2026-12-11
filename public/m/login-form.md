# Login Form

An email and password sign-in form with validation, a show-password toggle,
a remember-me checkbox, and a success state after a valid submit.

## Interaction

- Field errors reveal and collapse on staged grid-rows tweens with a rose dot plus the printed message; the success surface enters with `s02-dialog-in` and a check pop, and `defaultEmail`/`defaultPassword`/`defaultRemember` seed the uncontrolled fields.

## When to use

- Use it for authentication screens and compact sign-in blocks.
- Do not use it for registration; use `SignupForm`.

## Install

```tsx
import { LoginForm } from "@kumi/ui/login-form"
```

## Usage

```tsx
<LoginForm onSubmit={({ email, remember }) => signIn(email, remember)} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(values) => void` | — | Called with `{ email, password, remember }` after validation |
| `forgotHref` | `string` | `"#forgot-password"` | Forgot-password link destination |
| `forgotLabel` | `string` | `"Forgot password?"` | Forgot-password link text |
| `submitLabel` | `string` | `"Sign in"` | Submit button text |
| `variant` | `"default" \| "quiet"` | `"default"` | Reserved surface variant |

Validation: a well-formed email and a non-empty password are required. Errors
clear as the user types and are announced with `role="alert"`.

## Accessibility

Labels are programmatically tied to fields, `aria-invalid` and
`aria-describedby` wire errors to inputs, and the password toggle has an
accessible name that flips between Show and Hide. The success state is text,
not color alone.

## Do / Don't

- Do wire `onSubmit` to your real auth call; the success state is a demo of the
  post-submit UI, not a session.
- Don't enforce a minimum password length at login; users must be able to enter
  whatever password they set when signing up.
