# Duration input

Hours, minutes and seconds segments that emit a total in seconds.

## When to use

- Use it when a form needs this exact interaction on a matte obsidian surface.
- Do not use it for unrelated controls; compose `Input`, `Slider`, and `Button` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value / defaultValue | number | 0 | Total duration in seconds |
| onValueChange | (totalSeconds: number) => void | — | Fired when any segment changes |
| showSeconds | boolean | true | Show the seconds segment |
| disabled | boolean | false | Disables every segment |
| variant / size | "default" | "quiet" / "sm" | "md" | "default" / "md" | Panel surface and density |
| className | string | — | Merged after the component classes |

## Motion & touch

- Segment edits update the live readout immediately (with a `--rx-sky` dot beside the printed total); hover/focus use 150–200ms `--ease-snappy` tweens and collapse under `prefers-reduced-motion`.
- Every segment is at least 44px tall on touch widths and the segment row stays inside 390px.
- The example autoplays a calm 2.6s loop through durations, pauses on hover/focus, hands over permanently on first interaction, cleans up its timers, and stays static under `prefers-reduced-motion`.

## Accessibility

Options are real buttons/selects with a labelled group (`radiogroup` where applicable), roving tabindex with Arrow/Home/End keys on grids, slider arrow keys on thumbs, and the standard focus-visible ring. State is never color alone — selected options carry `aria-checked` and a dotmatrix readout announces the value. Transitions collapse under `prefers-reduced-motion`.

## Do / don't

- Do keep a visible `label` (or `aria-label`) and the built-in focus rings.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
- Don't add manual replay chrome; motion is calm eased tweens only.
