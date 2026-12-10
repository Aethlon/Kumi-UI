# Carousel

Slide deck with arrow keys, dots and hover-pause. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/carousel
```

## Usage

```tsx
import { Carousel } from "@kumi/ui/carousel"

export default function CarouselDemo() {
  return (
    <Carousel
      label="Launch highlights"
      slides={[
        <div key="live" className="grid gap-2">
          <p className="text-lg font-semibold tracking-tight text-foreground">Relay-07 is live</p>
          <p className="text-sm font-normal text-muted-foreground">Healthy path serving runs in eu-west-1.</p>
        </div>,
        <div key="runs" className="grid gap-2">
          <p className="text-lg font-semibold tracking-tight text-foreground">128 runs today</p>
          <p className="text-sm font-normal text-muted-foreground">Planner and reviewer agents are sharing context.</p>
        </div>,
        <div key="next" className="grid gap-2">
          <p className="text-lg font-semibold tracking-tight text-foreground">Next: shared memory</p>
          <p className="text-sm font-normal text-muted-foreground">Runs will resume with their full history intact.</p>
        </div>,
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

- Every interactive element keeps a visible focus-visible ring (ring-3, ring/50) — never removed.
- Icon-only controls need an aria-label; status must never be conveyed by color alone.
- Keyboard: `Tab` — Move focus to the control; `Enter / Space` — Activate the focused control.

## Motion

- Autoplay advances the deck on an eased tween; hovering or focusing pauses it, and any manual navigation (arrows, dots, keys) hands it over permanently. A Pause / Play control is always available.
- Slide changes animate `transform` with ease-smooth; the active dot tweens its width and tone. Only the active slide is exposed (`aria-hidden` + `inert` on the rest).
- Micro-interactions use ease-snappy (250ms); entrances use ease-smooth (550ms) — eased tweens only, never spring physics.
- prefers-reduced-motion collapses animation globally and stops autoplay; new motion must not fight it.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`marquee`](#/docs/marquee) — Marquee
- [`flip-card`](#/docs/flip-card) — Flip card
