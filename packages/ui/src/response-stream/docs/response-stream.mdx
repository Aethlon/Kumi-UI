# Response stream

One answer streaming with stop, resume from the exact character, retry and queued steering notes. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/response-stream
```

## Usage

```tsx
import { ResponseStream } from "@kumi/ui/response-stream"

export default function ResponseStreamDemo() {
  return (
    <ResponseStream
      text="I found the stale grant in auth/tokens.ts: service accounts still get a 30-day refresh token with the admin scope baked in. The fix narrows the scope to auth:read, cuts the TTL to 14 days, and rotates the token on every use. Stop me any time and queue a note — I will pick up from the exact character where the stream paused, and the note rides along with the next chunk."
    />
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

- State changes morph: the indicator dot carries the state hue (sky streaming, amber stopped, rose failed, emerald done), the state word re-enters with a short eased rise, and the action row stages in/out through presence instead of snapping.
- Steering notes pop in and animate out before they unmount; the failed notice follows the same staged presence.
- The streaming text is the only continuous motion. Everything honours `prefers-reduced-motion`, where the stream settles instantly and exits collapse.
- The bundled example autoplays the answer and restarts the stream after it settles, pauses on hover/focus, hands over once you interact, and stays static under `prefers-reduced-motion`.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`root-cause-tree`](#/docs/root-cause-tree) — Root cause tree
- [`rewind-branches`](#/docs/rewind-branches) — Rewind branches
