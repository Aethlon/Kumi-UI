# Reasoning summary

Expandable model reasoning with per-step timing. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/reasoning-summary
```

## Usage

```tsx
import { ReasoningSummary } from "@kumi/ui/reasoning-summary"

export default function ReasoningSummaryDemo() {
  return (
    <ReasoningSummary
      defaultOpen
      totalDuration="3.2s"
      steps={[
        { label: "Analyzed the workspace", duration: "0.8s" },
        { label: "Identified affected files", duration: "1.1s" },
        { label: "Planned the consolidation", duration: "1.3s" },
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

- New messages should be announced politely (aria-live) without stealing focus.
- Avatars are aria-hidden decoration when the sender name is already text.
- Keyboard: `Tab` — Move between messages and their actions.

## Motion

- Messages enter with a short fade-up stagger; streaming text reveals incrementally with a live cursor.
- Scroll management animates to the newest message and respects reduced-motion settings.
- Transitions are eased tweens only — never spring physics.

## When to use

- Chat threads between people and agents.
- Compose Message + Bubble + actions instead of hand-rolling rows.

## When not to use

- For system-to-user notices that are not part of the thread — use Banner.

## Micro-interactions

- The header trigger is a 44px touch target with an eased hover/press tint,
  a visible focus ring, and a chevron that turns 180° (`--ease-smooth`) with
  the open state; the panel height tweens via the collapsible primitive —
  never an instant snap.
- While `status="thinking"` the printed label reads "Reasoning…" with a
  spinner and the active step carries the `--brand` breathing dot beside its
  printed step label and duration; completed steps settle to plain dots.
- Steps reveal with `s02-reveal` when the panel opens. The example cycles
  thinking → complete/expanded → complete/collapsed every 2.6s, pauses on
  hover/focus, hands over permanently when the header is toggled, and stays
  on the complete expanded state under `prefers-reduced-motion`.

## Related

- [`message-actions`](#/docs/message-actions) — Message actions
- [`response-switcher`](#/docs/response-switcher) — Response switcher
