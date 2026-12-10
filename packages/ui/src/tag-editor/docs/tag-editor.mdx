# Tag editor

A controlled list of tag chips. Type and press Enter or comma to add, Backspace on an empty draft removes the last tag, and every chip has its own remove button.

## When to use

- Use it when a form collects a small set of short labels (release tags, labels, keywords).
- Do not use it for free-form prose; use `Textarea` or a rich editor instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"Tags"` | Visible label bound to the input |
| value / defaultValue | string[] | `[]` | Controlled or uncontrolled tags (duplicates ignored) |
| onValueChange | (tags: string[]) => void | - | Fired whenever tags are added or removed |
| placeholder | string | `"Add a tag and press Enter"` | Input placeholder |
| suggestions | string[] | `[]` | Quick-add chips shown below the input |
| maxTags | number | - | Cap on tag count; input disables at the cap |
| disabled | boolean | `false` | Blocks adding, removing and suggestions |
| variant | `"default" \| "quiet"` | `"default"` | Panel surface: bordered card or flush row |
| size | `"sm" \| "md"` | `"md"` | Density of the surface and readouts |
| className | string | - | Merged after the component classes |

## Accessibility

The input keeps a visible label and the built-in focus ring. Remove buttons are named `Remove tag <name>`, the tag count is announced with `aria-live="polite"`, and keyboard add/remove works without a pointer.

## Do / don't

- Do keep tags short; long text belongs in a list editor.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
- Don't add manual replay chrome; motion is calm eased tweens only and collapses under `prefers-reduced-motion`.

## Micro-interactions

- A duplicate or over-limit add shakes the surface once (\<=200ms, `data-shaking`); the animation is skipped under `prefers-reduced-motion` while the state still reports.
- The tag count pops over 250ms when it changes (the count stays `aria-live`).
- Holding a tag chip for 500ms fills a progress bar, then arms a "Remove?" confirm instead of deleting. The visible x button removes directly; a focused chip arms with Shift+F10, confirms with Delete, and cancels with Escape.
- Add/suggestion buttons press at scale(0.98) over 120ms with 44px touch height on small screens.