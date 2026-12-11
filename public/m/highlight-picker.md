# Highlight picker

A swatch row of semantic highlight marks with a live demo sentence; the selected mark wraps the target clause in a `<mark>`.

## When to use

- Use it when a form needs this exact interaction on a matte obsidian surface.
- Do not use it for unrelated controls; compose `Input`, `Textarea`, and `Button` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| marks | HighlightMark[] | rx presets | `value`, `label`, token `className` per mark |
| value / defaultValue | string | "amber" | Selected mark; `""` means none |
| onValueChange | (value: string) => void | — | Fired on pick and on Clear |
| text / highlightText | string | demo sentence | Demo copy and the clause to mark |
| disabled | boolean | false | Disables swatches and Clear |
| variant | `"default" \| "quiet"` | `"default"` | Panel surface: bordered card or flush row |
| size | `"sm" \| "md"` | `"md"` | Density of the surface and readouts |
| className | string | — | Merged after the component classes |

## Accessibility

Swatches are toggle buttons (`aria-pressed`) inside a labelled group; the value readout updates in a badge. All colors are semantic `--rx-*` tokens.

## Do / don't

- Do keep a visible `label` (or `aria-label`) and the built-in focus rings.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
- Don't add manual replay chrome; motion is calm eased tweens only and collapses under `prefers-reduced-motion`.

## Interaction

- Swatches are 44px touch targets with press feedback (\ctive:scale-[0.98]\) and \ria-pressed\; the selected swatch carries a surface shadow. Colour is never the only signal — the badge prints the mark label word.
- Changing the mark tweens the \<mark>\ background colour (150–200ms \--ease-smooth\), so amber → emerald cross-fades instead of snapping.
- The example autoplays the mark cycling sky → emerald → amber → none every 2.6s, pausing on hover/focus and handing over on interaction.
