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

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

- State morphs (pending → approved, running → complete) fade and shift a few pixels with ease-smooth.
- Spinners and breathing dots are the only continuous motion, and they stop when the state settles.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`response-stream`](#/docs/response-stream) — Response stream
- [`root-cause-tree`](#/docs/root-cause-tree) — Root cause tree
