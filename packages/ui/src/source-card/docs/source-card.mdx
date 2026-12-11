# Source card

Source metadata card plus an inline citation pill. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/source-card
```

## Usage

```tsx
import { InlineCitation, SourceCard } from "@kumi/ui/source-card"

export default function SourceCardDemo() {
  return (
    <div className="grid max-w-md gap-4">
      <p className="text-sm font-normal text-foreground">
        Vector search returned 128 chunks
        <InlineCitation
          index={1}
          title="Relay telemetry handbook"
          url="https://example.com/telemetry"
          snippet="Heartbeats arrive every 30 seconds; two misses mark a relay offline."
        />
        with relevance scoring applied.
      </p>
      <SourceCard
        title="Relay telemetry handbook"
        url="https://example.com/telemetry"
        snippet="Heartbeats arrive every 30 seconds; two misses mark a relay offline."
      />
    </div>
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

- The card is an eased hover/focus/press surface (`--ease-snappy`,
  `active:scale-[0.98]`, focus tint mirroring hover) and reveals with
  `s02-reveal` when a source arrives; there is no hover-only affordance.
- The inline citation trigger is a 44px touch target on coarse pointers
  (shrinking inline on fine pointers), and its popover uses the staged
  floating tiers (`s02-menu-in` / `s02-menu-out` on `data-open` /
  `data-closed`), capped to the viewport width. The `--brand` tint always
  sits beside the printed index number.
- The example retrieves the next source every 2.6s (count printed in
  dotmatrix), pauses on hover/focus, hands over permanently on interaction
  — including opening a citation popover — and shows all sources statically
  under `prefers-reduced-motion`.

## Related

- [`starter-prompt`](#/docs/starter-prompt) — Starter prompt
- [`conversation`](#/docs/conversation) — Conversation
