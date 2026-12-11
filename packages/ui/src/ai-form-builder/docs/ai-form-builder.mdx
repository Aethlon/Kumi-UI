# AI form builder

Two-pane form builder: a field palette on the left appends rows to a live preview on the right. The header shows the form title, a dotmatrix field count, and a generate button that appends a suggested field set.

Row markup is intentionally self-contained and token-based (no schema-builder import); it composes the `Input`, `Button`, `Switch`, `Select`, and `Badge` primitives.

## Installation

```bash
npx shadcn@latest add @kumi/ai-form-builder
```

## Usage

```tsx
import { AiFormBuilder } from "@kumi/ui/ai-form-builder"

export default function Demo() {
  return (
    <AiFormBuilder
      title="Contact form"
      description="Add fields from the palette or generate a starting set."
      initialFields={[]}
      onFieldsChange={(fields) => console.log(fields.map((f) => f.label))}
    />
  )
}
```

Clicking a palette button (Text, Email, Number, Select, Toggle) appends a field to the preview. Each preview row can be removed with its trash button. **Generate fields** appends the suggested set (full name, email, plan select, notify toggle) unless `suggestedFields` is supplied.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"New form"` | Form title in the header |
| `description` | string | — | Supporting copy under the title |
| `initialFields` | `AiFormBuilderFieldDraft[]` | one text field | Fields seeded into internal state |
| `suggestedFields` | `AiFormBuilderFieldDraft[]` | contact-form set | Fields appended by the generate button |
| `generateLabel` | string | `"Generate fields"` | Generate button label |
| `submitLabel` | string | `"Submit"` | Preview submit button label |
| `disabled` | boolean | `false` | Disables palette, generate, remove, and preview controls |
| `onFieldsChange` | `(fields: AiFormBuilderField[]) => void` | — | Called after add, remove, or generate |
| `onSubmit` | `(values: Record<string, string \| boolean>) => void` | — | Called on preview submit, keyed by field id |
| `variant` | `"default" \| "quiet"` | `"default"` | Shell surface |
| `size` | `"sm" \| "md"` | `"md"` | Shell text size |
| `className` | string | — | Merged after the component classes |

Field kinds: `"text" | "email" | "number" | "select" | "toggle"`. A draft is `{ kind, label, placeholder?, options? }`; state fields add a stable `id`.

## Accessibility

- Every preview control has a visible label: inputs use `htmlFor`, selects and switches use `aria-labelledby` pointing at their row label.
- Palette and generate controls are real buttons with visible text; remove buttons are icon-only and carry `aria-label="Remove …"`.
- The field count is real text in a dotmatrix badge (`aria-live="polite"`), never conveyed by color alone.
- Focus-visible rings come from the composed primitives and are never removed.
- Motion is eased color/opacity tokens only and collapses under `prefers-reduced-motion`. Field rows enter once with a staged pop (≤300ms total, `--ease-spring` pop utility on the row, not physics) and tint on hover/focus-within.
- A toggle's state is a printed `ON`/`OFF` word beside an emerald dot when on — colour is never the only signal.
- Icon buttons carry 44px targets; panes stack below the `sm` breakpoint, so the builder stays usable at 390px with no horizontal page overflow.

## Do / Don't

- Do seed `initialFields` and `suggestedFields` with plain-language labels — they become control labels.
- Do handle `onFieldsChange` to persist the built form.
- Don't use it as a schema store: it renders one builder session from internal state; persist via `onFieldsChange`.
- Don't nest it inside another card with its own heavy shadow — the matte hairline shell is the surface.
