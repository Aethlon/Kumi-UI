# Review center

One queued change at a time, highest risk first — approve, edit, reject or skip by button or A/E/R/S keys. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/review-center
```

## Usage

```tsx
import { ReviewCenter } from "@kumi/ui/review-center"

export default function ReviewCenterDemo() {
  return (
    <ReviewCenter
      queue={[
        {
          id: "REV-1042",
          title: "Refresh token TTL wording in the auth docs",
          risk: "low",
          detail: "Prose only — no behaviour change. Safe to approve in bulk.",
          diff: `- refresh tokens expire after 30 days\n+ refresh tokens expire after 14 days`,
        },
        {
          id: "REV-1037",
          title: "Redact PII from the support data export",
          risk: "medium",
          detail:
            "Email addresses and phone numbers in exported tickets get masked before the CSV leaves the support tool.",
          diff: `  export_ticket(ticket)\n- email: ticket.requester.email\n+ email: mask_email(ticket.requester.email)\n- phone: ticket.requester.phone\n+ phone: "***"`,
        },
        {
          id: "REV-1031",
          title: "Rotate refresh tokens for service accounts",
          risk: "high",
          detail:
            "Three service grants were issued before the session-revocation patch. Approving rotates them and kills the old tokens immediately.",
    // …
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `queue` | `ReviewQueueItem[]` | — | Items to decide; sorted highest risk first |
| `onDecision` | `(id, action) => void` | — | Fires when an item is approved, edited, rejected or skipped |
| `defaultIndex` | `number` | `0` | Starting position in the sorted queue |
| `title` | `string` | `"Review queue"` | Section heading and accessible name |
| `className` | `string` | — | Additional classes merged onto the root |

## Accessibility

- Items are announced with a polite counter; the current item is staged in text, never color alone.
- Decision buttons are real buttons reachable with Tab and operable with Enter or Space, and carry `aria-keyshortcuts`.
- `A` / `E` / `R` / `S` mirror the buttons when focus is not in a typing target.
- Interactive elements keep a visible focus-visible ring — it is never removed.

## Motion

- The next queued item reveals with an eased fade/slide (`s02-reveal`) and the counter pops when it changes.
- Risk badges tween their tone at 200ms with `--ease-snappy`; buttons keep a visible press state.
- prefers-reduced-motion is honoured: every reveal and pop collapses to its end state.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`response-stream`](#/docs/response-stream) — Response stream
- [`root-cause-tree`](#/docs/root-cause-tree) — Root cause tree
