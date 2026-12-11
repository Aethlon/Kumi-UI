# Smart recommendation

Suggestion card with mono confidence, switchable alternatives, accept and dismiss with undo. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/smart-recommendation
```

## Usage

```tsx
import { SmartRecommendation } from "@kumi/ui/smart-recommendation"

export default function SmartRecommendationDemo() {
  return (
    <SmartRecommendation
      recommendations={[
        {
          id: "rollback",
          label: "Roll back",
          title: "Roll back RELAY-0420 to the last stable config",
          body: "The retry storm started with the 14:02 config push. Rolling back restores the previous backoff in minutes and keeps checkout stable while the patch is reviewed.",
          confidence: 0.87,
        },
        {
          id: "patch",
          label: "Patch retry",
          title: "Ship the retry backoff patch to checkout",
          body: "Cap jittered retries at three attempts and spread them over the existing backoff window. Fixes the storm without a rollback, but needs a staged rollout first.",
          confidence: 0.74,
        },
        {
          id: "escalate",
          label: "Escalate",
          title: "Escalate RELAY-0420 to the on-call engineer",
          body: "Hand the trace bundle and the drafted patch to on-call. Safest for blameless review, but checkout stays degraded until someone picks it up.",
          confidence: 0.52,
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

- Alternative pills and the Accept / Dismiss / Undo buttons are 44px touch
  targets with a 120ms `--ease-snappy` press (`active:scale-[0.98]`); hover
  tints always have focus/active equivalents and a visible focus ring.
- State colours always sit beside printed words: the `--brand` tint/pill
  with its printed label, mono confidence percentage, and the morph to a
  printed "Accepted · …" / "Dismissed · …" row with Undo.
- Suggestion swaps crossfade on an eased tween (`--ease-smooth`); under
  `prefers-reduced-motion` the morphs land instantly on their end state.
- The example cycles the selected alternative every 2.6s, pauses on
  hover/focus, hands over permanently on the first interaction, and stays
  on the first suggestion under reduced motion.

## Related

- [`ai-answer`](#/docs/ai-answer) — AI answer
- [`bubble`](#/docs/bubble) — Bubble
