# Text scramble

Deterministic decode reveal: unresolved glyphs flicker through a seeded hash
while characters resolve left to right (or from the end, or from the centre),
each one easing from a muted to a full tone as it settles. The final text sits
invisibly underneath, reserving the exact line box, so glyph swaps never reflow
the line.

Built from the React Bits **Decrypted Text** and **Scramble** techniques,
adapted to Kumi tokens and made deterministic (no `Math.random`).

## Installation

```bash
npx shadcn@latest add @kumi/text-scramble
```

## Usage

```tsx
import { TextScramble } from "@kumi/ui/text-scramble"

export default function TextScrambleDemo() {
  return (
    <div className="grid gap-4">
      <p className="text-base font-normal text-foreground">
        <TextScramble text="Agent run initiated" loop />
      </p>
      <p className="text-sm font-normal text-muted-foreground">
        <TextScramble text="RELAY-0420 // EU-WEST-1" mono loop />
      </p>
      <p className="text-sm font-normal text-muted-foreground">
        <TextScramble text="resolve from the centre" revealDirection="center" loop />
      </p>
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | required | Final text. The decode restarts whenever it changes. |
| `className` | `string` | - | Classes merged onto the root span. |
| `speed` | `number` | `1` | Reveal multiplier. `1` is ~600ms, `2` ~300ms. |
| `mono` | `boolean` | `false` | Renders in the dot-matrix face with tabular figures. |
| `replayOnHover` | `boolean` | `false` | Restarts the decode when the pointer enters. |
| `loop` | `boolean` | `false` | Repeats the decode after `loopDelayMs`. |
| `loopDelayMs` | `number` | `2400` | Hold time between loop cycles. |
| `characters` | `string` | built-in glyph set | Glyph alphabet used for unresolved characters. |
| `revealDirection` | `"start" \| "end" \| "center"` | `"start"` | Where resolved characters appear first. |

## Accessibility

- The root carries the final text as its accessible name (`aria-label`); both
  the visible decode layer and the invisible measuring layer are `aria-hidden`.
- The settled text is always present in the layout, so the component never
  collapses or jumps while decoding.
- `prefers-reduced-motion: reduce` renders the final text immediately with every
  character resolved; no decode runs and no loop starts.
- The loop pauses on hover and focus; `replayOnHover` is an explicit opt-in
  restart, never the only way to see the effect.

## Motion

- Characters resolve on an `easeInOutCubic` curve; unresolved glyphs change on
  a 50ms frame bucket, from a seeded hash of `(character, frame, run)`.
- Each character's opacity eases `0.6 → 1` as it resolves (150–200ms
  `ease-snappy`), so the settle reads without moving layout.
- Only glyph content and opacity change. No transform, no width animation.

## When to use

- Short technical labels, run IDs, status lines and terminal-flavoured text.
- A heading that should "decrypt" once, or loop calmly in a hero.

## When not to use

- Long prose, code, or anything users need to read while it is still decoding.
- Numbers that carry live meaning; use count-up for values.
- Repeatedly on the same screen: many decodes at once read as noise.

## Related

- [`streaming-text`](#/docs/streaming-text) - incremental stream with a caret
- [`blur-text`](#/docs/blur-text) - blur-to-clear word reveal
- [`count-up`](#/docs/count-up) - animated numeric value
