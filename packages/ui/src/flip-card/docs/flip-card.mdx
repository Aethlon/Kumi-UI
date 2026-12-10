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

- `front` / `back` — ReactNode. The two faces; both stay mounted so the flip has something to rotate.
- `flipped` — boolean. Controlled face state. Omit it and the card keeps its own state.
- `defaultFlipped` — boolean, default `false`. Initial face when uncontrolled.
- `onFlippedChange` — `(flipped: boolean) => void`. Called whenever hover, tap or keyboard requests a flip; with `flipped` set, the parent decides whether it happens.
- `className` — string. Additional classes merged onto the root element. The root sizes itself to `min(100%, 24rem)` wide with a 4/3 aspect ratio (min-height 14rem) so the absolutely-positioned faces cannot collapse the card inside shrink-to-fit parents. To size the card below 24rem wide, also pass a `min-w-*` override (e.g. `min-w-48`).
- Interaction — hover flips only on devices with a fine pointer (`hover: hover` and `pointer: fine`); on touch devices, tap toggles. `Enter` / `Space` always toggle; `aria-pressed` and the `aria-label` reflect the visible face.

## Accessibility

- Every interactive element keeps a visible focus-visible ring (ring-3, ring/50) — never removed.
- Icon-only controls need an aria-label; status must never be conveyed by color alone.
- Keyboard: `Tab` — Move focus to the control; `Enter / Space` — Activate the focused control.

## Motion

- The card rotates on a 320ms `--ease-smooth` tween; hover and press stay inside the 150–250ms snappy range, and the face content cascades in (`s02-list-in`) so a flip reads as one staged idea.
- Press gives `active:scale-[0.99]` feedback.
- prefers-reduced-motion collapses animation globally: the flip lands on its end face instantly; new motion must not fight it.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`magnetic-button`](#/docs/magnetic-button) — Magnetic button
- [`text-scramble`](#/docs/text-scramble) — Text scramble
