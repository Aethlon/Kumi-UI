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

## Micro-interactions

- Boxes transition background/border/colour with `--ease-snappy`; filled boxes lift to the card surface, the live status message pops on every status change, and Verify/Resend are 44px press-polished targets on touch screens.
- Entering the error state shakes the group exactly once (≤4px, ~200ms, never loops; skipped under reduced motion — the rose tone and printed message carry it). Success keeps the emerald tone on boxes, text and message together.
- The example is a living demo: a deterministic ~2.6s loop through partial → correct (verifies) → wrong (fails) codes that pauses on hover/focus, hands over permanently the moment you type or paste, and stays static under reduced motion.
