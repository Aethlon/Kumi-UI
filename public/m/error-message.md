# Error Message

ErrorMessage is a failed message bubble: a destructive-tone bubble with an
icon, an optional title, and a retry action. Use it when a send or receive
failed but the message is still in the thread.

## When to use

- A message that could not be delivered, with a way to retry it.
- Keep the failure inline in the conversation instead of a toast.

Do not use it for page-level errors (use Alert) or for a form field error.

## Installation

```bash
npx shadcn@latest add @kumi/error-message
```

## Usage

```tsx
import { ErrorMessage } from "@kumi/ui/error-message"

<ErrorMessage
  sender="You"
  time="08:43"
  avatarLabel="YO"
  title="Couldn't send"
  message="The relay dropped the packet."
  onRetry={() => resend()}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `message` / `children` | `ReactNode` | — | Error copy; `children` wins |
| `title` | `string` | — | Short heading above the copy |
| `sender` / `time` | `string` | — | Header row; `time` is dotmatrix |
| `avatarLabel` | `string` | — | Avatar initials |
| `align` | `"start" \| "end"` | `"start"` | Bubble side |
| `onRetry` / `retryLabel` | `() => void` / `string` | — / `"Retry"` | Retry action; hidden without a handler |
| `tone` / `size` | variant | `"destructive"` / `"md"` | Visual tone and text size |

## Accessibility

- The copy is wrapped in `role="alert"`, so the failure is announced, opening with a screen-reader severity word (`Error:` for the destructive tone, `Heads up:` for `muted`) so the tone is never colour alone.
- The retry action is a real button with a visible focus ring, a 44px touch target, and an eased background tween across hover/focus/active.

## Do / Don't

- Do keep the retry next to the failed bubble so the recovery path is obvious.
- Don't reuse it for warnings that succeeded — use a notice or status pill.
