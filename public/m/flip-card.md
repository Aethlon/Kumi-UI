# Flip card

Two-sided card that flips on hover or tap. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/flip-card
```

## Usage

```tsx
import { FlipCard } from "@kumi/ui/flip-card"

export default function FlipCardDemo() {
  return (
    <FlipCard
      front={
        <>
          <p className="text-lg font-semibold tracking-tight text-foreground">Relay-07</p>
          <p className="text-sm font-normal text-muted-foreground">
            Hover or tap to inspect the healthy path.
          </p>
        </>
      }
      back={
        <>
          <p className="font-dotmatrix text-xs text-brand">99.98% UPTIME</p>
          <p className="text-sm font-normal text-muted-foreground">
            61 runs in the last hour, zero failed handoffs.
          </p>
        </>
      }
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element. The root sizes itself to `min(100%, 24rem)` wide with a 4/3 aspect ratio (min-height 14rem) so the absolutely-positioned faces cannot collapse the card inside shrink-to-fit parents. To size the card below 24rem wide, also pass a `min-w-*` override (e.g. `min-w-48`).
- Interaction — hover flips only on devices with a fine pointer (`hover: hover` and `pointer: fine`); on touch devices, tap toggles. `Enter` / `Space` always toggle; `aria-pressed` and the `aria-label` reflect the visible face.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Every interactive element keeps a visible focus-visible ring (ring-3, ring/50) — never removed.
- Icon-only controls need an aria-label; status must never be conveyed by color alone.
- Keyboard: `Tab` — Move focus to the control; `Enter / Space` — Activate the focused control.

## Motion

- Micro-interactions use ease-snappy (250ms); entrances use ease-smooth (550ms) — eased tweens only, never spring physics.
- prefers-reduced-motion collapses animation globally; new motion must not fight it.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`magnetic-button`](#/docs/magnetic-button) — Magnetic button
- [`text-scramble`](#/docs/text-scramble) — Text scramble
