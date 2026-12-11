# Color swatch picker

Swatches mapped to semantic brand and rx telemetry tokens — never raw hex.

## When to use

- Use it when a form needs this exact interaction on a matte obsidian surface.
- Do not use it for unrelated controls; compose `Input`, `Slider`, and `Button` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| swatches | ColorSwatchOption[] | brand + rx tokens | Choices with value, label and token class |
| value / defaultValue | string | — | Selected token value |
| onValueChange | (value: string) => void | — | Fired when a swatch is picked |
| disabled | boolean | false | Disables every swatch |
| variant / size | "default" | "quiet" / "sm" | "md" | "default" / "md" | Panel surface and density |
| className | string | — | Merged after the component classes |

## Accessibility

Options are real buttons/selects with a labelled group (`radiogroup` where applicable), roving tabindex with Arrow/Home/End keys on grids, slider arrow keys on thumbs, and the standard focus-visible ring. State is never color alone — selected options carry `aria-checked` and a dotmatrix readout announces the value. Transitions collapse under `prefers-reduced-motion`.

## Motion & touch

- Swatches are 44px (`size-11`) touch targets that press at `active:scale-[0.98]`; the selected check pops in with `s02-check-pop` while `aria-checked` and the dotmatrix readout carry the state in words.
- The example autoplays token colours every 2.6s, pauses on hover/focus, and hands over on first interaction; the disabled picker stays static.

## Do / don't

- Do keep a visible `label` (or `aria-label`) and the built-in focus rings.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
- Don't add manual replay chrome; motion is calm eased tweens only.
