# Submit actions

The composer's closing action row: optional status text, an optional secondary (ghost) action such as *Save draft*, and the primary submit button with a loading state.

## When to use

- Use it at the foot of a form or composer that ends in a submit.
- For abandoning edits use `CancelActions`; for generic rows use `FormActions`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| submitLabel | string | `"Submit"` | Primary button label (becomes `Submitting…` while loading) |
| secondaryLabel | string | - | Optional ghost button; omit to hide it |
| status | ReactNode | - | Helper text shown opposite the buttons |
| loading | boolean | `false` | Spinner in the submit button; disables both actions |
| disabled | boolean | `false` | Blocks both actions |
| onSubmit / onSecondary | () => void | - | Action callbacks |
| variant | `"default" \| "quiet"` | `"default"` | Bordered bar or flush row |
| size | `"sm" \| "md"` | `"md"` | Density |
| align | `"start" \| "end" \| "between"` | `"end"` | Row alignment |

## Accessibility

The row is a labelled `role="group"`. While loading the submit button carries `aria-busy`, shows a `role="status"` spinner, and both buttons are natively disabled. The status text sits in a polite live region, and the two button labels crossfade inside a stacked grid so the button width never jumps. Buttons keep 44px touch targets on phones.

## Motion

- The submit label and `Submitting…` crossfade in a stacked grid (150ms `--ease-snappy`) instead of swapping text; the status line staggers in on each change (`s02-list-in`).
- Actions ease hover and press states and depress to 0.98.
- `prefers-reduced-motion` collapses the crossfade and stagger to their end states; the living example runs the publish cycle every ~2.6s, pauses on hover or focus, and hands over permanently once you interact.

## Do / don't

- Do put transient status (saved, error) in `status` rather than in the button label.
- Do not put destructive actions in this row; use `CancelActions`.
