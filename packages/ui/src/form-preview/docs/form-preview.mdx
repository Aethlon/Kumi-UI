# Form Preview

Schema-driven live form preview: pass a `fields` array and get labeled
`Input` / `Textarea` / `Switch` / `Select` controls, required-field
validation, and a submitted-values summary panel.

## When to use

- Use it to preview a generated or configured form schema before wiring it to
  a backend (the live example switches between three schemas).
- Do not use it as the only form layer in production flows that need rich
  server validation, async checks, or file uploads — pair it with your real
  submit handling via `onSubmit`.

## Usage

```tsx
import { FormPreview } from "@kumi/ui/form-preview"

<FormPreview
  title="Contact us"
  fields={[
    { id: "name", label: "Full name", type: "text", required: true },
    { id: "email", label: "Email", type: "email", required: true },
    {
      id: "topic",
      label: "Topic",
      type: "select",
      options: [
        { value: "support", label: "Support" },
        { value: "billing", label: "Billing" },
      ],
    },
    { id: "updates", label: "Email me updates", type: "toggle" },
  ]}
  onSubmit={(values) => console.log(values)}
/>
```

Field types: `text`, `email`, and `number` render `Input`; `textarea`
renders `Textarea`; `select` renders the Base UI `Select` (options may be
plain strings or `{ value, label }` objects); `toggle` renders `Switch`.

Submitting validates `required` fields (a required toggle must be on).
Invalid fields get `aria-invalid`, an error message wired through
`aria-describedby`, and focus moves to the first invalid control. A valid
submit freezes a snapshot into the success panel, which lists each label
with its submitted value in `font-dotmatrix`. The reset action restores
`initialValues` and clears errors and the success panel.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fields` | `FormPreviewField[]` | — | Schema: `{ id, label, type, required?, placeholder?, options? }` |
| `title` | `string` | — | Heading above the fields |
| `description` | `string` | — | Muted copy under the title |
| `submitLabel` | `string` | `"Submit"` | Submit button label |
| `resetLabel` | `string` | `"Reset"` | Reset button label |
| `initialValues` | `Record<string, string \| boolean>` | — | Starting values keyed by field id |
| `disabled` | `boolean` | `false` | Disables every control and action |
| `density` | `"default" \| "compact"` | `"default"` | Card padding density |
| `onSubmit` | `(values) => void` | — | Called with collected values after a valid submit |
| `onReset` | `() => void` | — | Called after resetting |

## Accessibility

- Every control has a visible `<label>`; `select` and `toggle` controls use
  `aria-labelledby` pointing at their label.
- Required fields are marked with a `*` plus screen-reader-only
  "(required)" text and `aria-required`.
- Errors use `aria-invalid` + `aria-describedby` to a `role="alert"`
  message; the success panel is a `role="status"` region.
- Controls keep the primitives' visible `focus-visible` rings, and all
  motion is eased `motion-safe` transitions (no animation under
  `prefers-reduced-motion`).

## Do / don't

- **Do** give every field a stable, slug-like `id` — it keys the value and
  seeds the control id.
- **Do** keep labels short; on narrow screens fields stack full-width.
- **Don't** rely on `placeholder` as the only label — it is not announced.
- **Don't** mark a toggle `required` unless "on" is the intended valid
  state.

## Interaction

- State changes are eased tweens (150–300ms); nothing snaps and no animation
  blocks input.
- Interactive targets are at least 44px tall with focus-equivalent states —
  no hover-only affordances, and nothing overflows horizontally at 390px.
- Status and kind colours sit on indicators only and always pair with a
  printed word.
- The example is a living demo: it autoplays its primary state roughly every
  2.6s, pauses on hover/focus, hands over permanently on first interaction,
  cleans up its timers on unmount, and renders a static representative state
  under `prefers-reduced-motion`.
