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

The row is a labelled `role="group"`. While loading the submit button carries `aria-busy`, shows a `role="status"` spinner, and both buttons are natively disabled.

## Do / don't

- Do put transient status (saved, error) in `status` rather than in the button label.
- Do not put destructive actions in this row; use `CancelActions`.
