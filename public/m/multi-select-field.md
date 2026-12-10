# Multi Select Field

A labelled multi-choice field: a searchable popover list (grouped, checkbox rows) whose selections render below as removable chips, with an optional `maxSelected` cap and a dotmatrix count readout.

## When to use

- Use it for tags, owners, and scope pickers where several values are expected.
- The chip row and "Clear all" stay usable without opening the popover, which keeps corrections fast.
- Do not use it for choosing exactly one value — use a Select variant instead.

## Installation

```bash
npx shadcn@latest add @kumi/multi-select-field
```

## Usage

```tsx
import { MultiSelectField } from "@kumi/ui/multi-select-field"

<MultiSelectField label="Project tags" defaultValue={["design"]} onValueChange={setTags} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Visible field label linked to the trigger. |
| `options` | `MultiSelectFieldOption[]` | `DEFAULT_MULTI_SELECT_FIELD_OPTIONS` | Searchable options with optional group + disabled. |
| `value` / `defaultValue` | `string[]` | `[]` | Controlled or initial selected values. |
| `onValueChange` | `(value: string[]) => void` | — | Fired with the next full selection. |
| `maxSelected` | `number` | — | Caps selection; unselected options disable at the cap. |
| `placeholder` / `searchPlaceholder` | `string` | `"Select options"` / `"Search options…"` | Trigger and popover search copy. |
| `size` | `"sm" \| "default"` | `"default"` | Field spacing density. |
| `disabled` | `boolean` | `false` | Disables the trigger and chip removal. |

## Variants

`size` (`sm`, `default`) via `multiSelectFieldVariants` controlling field spacing.

## Accessibility

- Every field has a visible `label` linked with `htmlFor`; invalid fields use `aria-invalid` and `aria-describedby` pointing at the error text.
- Validity is announced in dotmatrix text, never colour alone.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do validate on blur and keep the formatted value in state so consumers store the canonical form.
- Don't widen the pattern set silently — switch `country` (or pass the right pattern) instead.
