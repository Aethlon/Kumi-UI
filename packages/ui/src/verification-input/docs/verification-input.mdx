# Verification Input

Code boxes with a verification lifecycle: `idle → verifying → success | error`, a live status message, an optional Verify button, and a Resend action.

## Install

```tsx
import { VerificationInput } from "@kumi/ui/verification-input"
```

## When to use

- Use when the code is checked on the same screen (identity verification, step-up auth).
- Do not use for fire-and-forget codes you submit elsewhere (OtpField).

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `onVerify` | `(code) => boolean \| Promise<boolean>` | Enables Verify button + auto-verify on complete |
| `autoVerify` | boolean (default `true` with `onVerify`) | Verify as soon as the last box fills |
| `status` / `onStatusChange` | `idle\|verifying\|success\|error` | Controlled status, or uncontrolled via `onVerify` |
| `onResend` / `resendLabel` | | Renders a ghost Resend button |
| `successMessage` / `errorMessage` / `verifyingMessage` | string | Live-region status text |
| `length` / `groupSize` | number (6 / 3) | Box count and dash grouping |
| `onChange` / `onComplete` | `(value) => void` | Standard box callbacks |

## Accessibility

Status text is a `role="status"` live region; boxes are `disabled` while verifying and marked invalid on error. Editing after a result resets the status to idle. The full box keyboard contract (advance, Backspace, paste, arrows) applies.

## Do / don't

- Do keep `onVerify` fast and idempotent — auto-verify fires once per completed code.
- Don't drive `status` manually if you also pass `onVerify`; pick one source of truth.
