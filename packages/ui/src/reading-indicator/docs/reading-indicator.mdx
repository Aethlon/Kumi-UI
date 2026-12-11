# Reading Indicator

Delivery and read-state for a sent message — sent, delivered, seen — with a breathing typing state for the other side.

## Installation

```bash
npx shadcn@latest add @kumi/reading-indicator
```

## Usage

```tsx
import { ReadingIndicator } from "@kumi/ui/reading-indicator"

<ReadingIndicator status="seen" timestamp="08:42" />
<ReadingIndicator status="typing" label="Mina is typing" />
```

## API

- `status` — `"sent" | "delivered" | "seen" | "typing"`. Defaults to `"seen"`.
- `label` — visible label. Defaults to the status noun (`Seen`, `Typing…`).
- `showLabel` — hide the visible label while keeping it for screen readers.
- `timestamp` — dotmatrix time rendered after the label, for example `08:42`.
- `variant` — `default | quiet`. `size` — `sm | md`.
- `children` — custom label content; overrides `label` when provided.
- Standard span props are forwarded to the root element.

## Accessibility

The root is a polite live region (`role="status"`, `aria-atomic`), so a status change is announced without stealing focus. The seen state uses the brand signal color; icons are decorative, and the text label always carries the meaning. Typing dots settle to a static row under `prefers-reduced-motion`, and `data-motion` reports the state.

## Motion

Each status swaps in a keyed pair: the glyph settles with a short scale-and-fade (`--ease-snappy`) and the label crossfades upward into a width-reserved slot, so the timestamp does not jump. Typing dots rise and fade on a staggered eased tween. Under `prefers-reduced-motion` both land directly on their final state. The example cycles sent → delivered → seen → typing every 2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion (`data-autoplay`).

## When to use

- Under your own outgoing message in a direct or group thread.
- To show a peer is composing before their message lands.

## When not to use

- For agent run telemetry — use a status pill or `TypingIndicator` instead.
- As the only signal of delivery in safety-critical flows; pair it with server state.
