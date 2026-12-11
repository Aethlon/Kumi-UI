# Form Summary

Whole-form error summary: a count-aware heading and a list of problems that jump focus to the offending field.

## Install

```tsx
import { FormSummary } from "@kumi/ui/form-summary"
```

## Usage

```tsx
<FormSummary
  items={[
    { label: "Email address", message: "needs an @", fieldId: "email" },
    { label: "Password", message: "needs at least 8 characters", fieldId: "password" },
  ]}
/>
```

## When to use

- Use after a failed submit, alongside per-field `FieldError` messages.
- Selecting an item focuses its field (`fieldId`); pass `onItemSelect` to scroll, track, or handle activation yourself.
- Do not use for a single field error — `FieldError` covers that.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `FormSummaryItem[]` | `[]` | `{ label, message?, fieldId?, id? }` per problem |
| `title` | `ReactNode` | count-aware | Heading override, e.g. "Check the form" |
| `onItemSelect` | `(item) => void` | — | Called after focusing the item's field |
| `variant` | `"destructive" \| "neutral"` | `"destructive"` | Error-toned or neutral surface |
| `size` | `"sm" \| "default"` | `"default"` | Padding |
| `children` | `ReactNode` | — | Custom list content instead of `items` |
| `className` | `string` | — | Merged after the variant classes |

Renders nothing when `items` is empty and no `children` are given, so it can sit unconditionally in a form.

## Accessibility

- The container uses `role="alert"` with a heading, so it is announced when it appears after submit.
- Items with a `fieldId` (or an `onItemSelect` handler) render as real buttons with visible focus rings; activating one moves focus to that field.
- Each field also keeps its own `aria-invalid` + `aria-describedby` error wiring.

## Do / Don't

- Do keep messages short and fix-oriented, mirroring the per-field errors.
- Don't leave a stale summary on screen after the errors are fixed — drive `items` from current validation state.

## Interaction

- Appearing and leaving are staged, never snapped: the summary enters with \s02-dialog-in\ on \data-open\, items stagger with \s02-list-in\, and when the problems clear it plays the faster \s02-dialog-out\ on \data-closed\ (count frozen at the last value) before unmounting. Under reduced motion it unmounts immediately. A summary that starts empty still renders nothing.
- Each problem row is a 44px touch target with press feedback and a visible focus ring; activating it focuses its field.
- The example autoplays submit → summary appears → fields fill in → summary clears, pausing on hover/focus and handing over permanently on interaction.
