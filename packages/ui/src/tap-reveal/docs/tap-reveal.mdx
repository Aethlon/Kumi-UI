# Tap reveal

Press or tap a surface and it reveals a second layer under the pointer through a soft circular mask that follows the finger and grows on press. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/tap-reveal
```

## Usage

```tsx
import { TapReveal } from "@kumi/ui/tap-reveal"

export default function TapRevealDemo() {
  return (
    <TapReveal
      mode="toggle"
      label="Redacted memo — activate to reveal the unredacted text"
      reveal={<p>The real sentence, with the key fact highlighted.</p>}
    >
      <p>The sentence with the key fact redacted.</p>
    </TapReveal>
  )
}
```

The root sizes to its base layer. Give `children` and `reveal` the same layout — they stack exactly, so text under the lens lines up with the layer beneath. The reveal layer inherits the root padding, so only the masked content differs.

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | Base layer, visible outside the reveal circle. |
| `reveal` | `ReactNode` | — | Revealed layer shown through the circular mask. Rendered `aria-hidden`: keep equivalent text in the base layer (the example carries it in `sr-only` spans). |
| `radius` | `number` | `88` | Reveal circle radius in pixels. |
| `mode` | `"hold" \| "toggle"` | `"hold"` | `hold` reveals only while pressed; `toggle` keeps the reveal after a tap and a second tap hides it. |
| `label` | `string` | — | Accessible label for the focusable root. |
| `revealed` | `boolean` | — | Controlled revealed state. Omit for internal state. |
| `defaultRevealed` | `boolean` | `false` | Initial revealed state when uncontrolled. |
| `onRevealedChange` | `(revealed: boolean) => void` | — | Called whenever a pointer or keyboard request changes the reveal. |
| `variant` | `"default" \| "quiet"` | `"default"` | `quiet` drops the border, background and shadow. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding, minimum height (44px floor) and radius: sm `rounded-md`, md `rounded-lg`, lg `rounded-2xl`. |
| `className` / `style` | `string` / `CSSProperties` | — | Additional classes and styles merged onto the root. |
| `data-revealed` | attribute | `"false"` | `"true"` while the reveal is showing. |

Pointer behavior: `pointerdown` starts the reveal at the pointer and captures it, `pointermove` follows 1:1, `pointerup` hides in `hold` mode (it stays in `toggle`), and `pointercancel` / `pointerleave` cancel and hide. Positions are written to the `--tr-x` / `--tr-y` / `--tr-r` custom properties on the root via ref, so moving the pointer never re-renders.

## Keyboard

- `Tab` — Move focus to the surface (visible focus ring).
- `Enter` / `Space` — Toggle the reveal at the last pointer position, or the centre when there is none.
- `Arrow keys` — Move the reveal centre 16px at a time.
- `Escape` — Hide the reveal.

## Accessibility

- The root is a focusable `role="button"` (`tabIndex` 0). In `toggle` mode `aria-pressed` reflects the revealed state; `aria-label` comes from `label`.
- The reveal layer is `aria-hidden` and `pointer-events-none` — it is a visual duplicate of the base layout. Put the essential text in the base layer; only the presentation differs under the lens.
- The surface is at least 44px tall on touch and uses `touch-manipulation`, so taps never wait on double-tap zoom while scrolling still works.
- Every interactive element keeps a visible focus-visible ring (ring-3, ring/50) — never removed.
- Status must never be conveyed by color alone; the reveal state is also in `aria-pressed` / `data-revealed`.

## Motion

- The radius custom property `--tr-r` is registered with `@property` (`<length>`, inherits false, initial `0px`) in a scoped style tag, so it tweens as a length: 180ms `--ease-smooth` growing in, 120ms `--ease-exit` closing. The mask is a radial gradient that is solid to 55% and fades to transparent.
- Under `prefers-reduced-motion` the radius transition is disabled — the reveal lands instantly instead of tweening.

## When to use

- A second reading of the same surface belongs under the fingertip: redacted-to-clear documents, before/after inspection, hidden detail on a card or photo.
- The reveal is the interaction itself and the base content must stay put underneath.

## When not to use

- Discrete actions — use Button, Toggle or Flip card instead; a lens is for inspection, not activation.
- Content that must be reachable by assistive technology only through the reveal layer — mirror it in the base layer first.

## Related

- [`flip-card`](#/docs/flip-card) — Flip card
- [`before-after-slider`](#/docs/before-after-slider) — Before / after slider
