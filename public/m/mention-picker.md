# Mention picker

Type `@` inside the message to filter people or agents, move with the arrow keys, and press Enter to insert the mention.

## Interaction

- The suggestions listbox is a floating surface: it enters with `s02-menu-in` on `data-open`, plays `s02-menu-out` on `data-closed` before unmounting, staggers via Base UI list behaviour, and its options are at least 44px tall with an eased press.

## When to use

- Use it when a form needs this exact interaction on a matte obsidian surface.
- Do not use it for unrelated controls; compose `Input`, `Textarea`, and `Button` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| options | MentionOption[] | — | `id`, `label`, optional `detail` per row |
| value / defaultValue | string | "" | Controlled or uncontrolled text |
| onValueChange | (value: string) => void | — | Fired on every edit and pick |
| onMentionSelect | (mention) => void | — | Fired when a mention is inserted |
| disabled | boolean | false | Disables input and dropdown |
| variant | `"default" \| "quiet"` | `"default"` | Panel surface: bordered card or flush row |
| size | `"sm" \| "md"` | `"md"` | Density of the surface and readouts |
| className | string | — | Merged after the component classes |

## Accessibility

The input is a combobox (`aria-expanded`, `aria-controls`, `aria-activedescendant`); ArrowDown/ArrowUp cycle the active option, Enter picks, Escape dismisses.

## Do / don't

- Do keep a visible `label` (or `aria-label`) and the built-in focus rings.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
- Don't add manual replay chrome; motion is calm eased tweens only and collapses under `prefers-reduced-motion`.
