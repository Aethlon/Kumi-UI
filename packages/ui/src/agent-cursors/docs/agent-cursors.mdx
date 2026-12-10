# Agent cursors

Multiplayer-style document with drifting agent pointers and hover comments. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-cursors
```

## Usage

```tsx
import { AgentCursors } from "@kumi/ui/agent-cursors"

export default function AgentCursorsDemo() {
  return (
    <AgentCursors
      title="RELAY-0420 · Postmortem draft"
      text={`Latency on checkout spiked to 1.8s at 08:41 UTC after the retry policy shipped without a backoff cap. The orchestrator routed run #A013F to the researcher first, who traced the storm to a tight retry loop in checkout/retry.ts.

The coder's patch caps backoff at two seconds with jitter and adds a circuit breaker after five consecutive failures. Reviewer sign-off is still pending on the rollback note, which needs to land before this ships to production.`}
      cursors={[
        {
          name: "Researcher",
          x: 14,
          y: 20,
          comment: "Trace matches the 08:41 spike in RELAY-0420 — see telemetry/export.csv.",
        },
        {
          name: "Coder",
          x: 52,
          y: 48,
          comment: "Backoff cap landed in checkout/retry.ts. Tests green on run #A013F.",
        },
        {
          name: "Reviewer",
          x: 72,
          y: 12,
          comment: "Needs a rollback note before this ships.",
        },
      ]}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Each pointer is a real `button` labelled `"<name>: <comment>"`, with `aria-expanded` and `aria-describedby` wired to its tooltip.
- Comments open on hover, focus, click/tap or Enter, and close again with `Escape` or a second activation.
- Identity hues (violet, sky, emerald) always sit beside the printed agent name; color is never the only carrier.
- The 44px hit area is padded around the pointer glyph, and the overlay is not hidden from assistive tech.

## Motion

- Pointers drift with a calm eased follow; the loop stops entirely under `prefers-reduced-motion`.
- Tooltips stage their entrance (fade + 4px scale, `--duration-tooltip-in`) and a faster exit, and flip to the left near the right edge so nothing overflows at 390px.
- Chips lift on hover/focus and the caret breathes only while the cursor is live.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-fleet`](#/docs/agent-fleet) — Agent fleet
- [`agent-findings`](#/docs/agent-findings) — Agent findings
