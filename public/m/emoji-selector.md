# Emoji selector

Searchable unicode emoji grid panel with a live selection readout.

## When to use

- Use it when a form needs this exact interaction on a matte obsidian surface.
- Do not use it for unrelated controls; compose `Input`, `Slider`, and `Button` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| emojis | EmojiOption[] | built-in set | Choices with value, label, keywords |
| value / defaultValue | string | — | Selected emoji character |
| onValueChange | (value: string) => void | — | Fired when an emoji is picked |
| disabled | boolean | false | Disables search and grid |
| variant / size | "default" | "quiet" / "sm" | "md" | "default" / "md" | Panel surface and density |
| className | string | — | Merged after the component classes |

## Accessibility

Options are real buttons/selects with a labelled group (`radiogroup` where applicable), roving tabindex with Arrow/Home/End keys on grids, slider arrow keys on thumbs, and the standard focus-visible ring. State is never color alone — selected options carry `aria-checked` and a dotmatrix readout announces the value. Transitions collapse under `prefers-reduced-motion`.

## Do / don't

- Do keep a visible `label` (or `aria-label`) and the built-in focus rings.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
- Don't add manual replay chrome; motion is calm eased tweens only.
