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

## Micro-interactions

- The trigger and option rows are 44px on touch widths and press at scale(0.98); highlighted rows translate 2px with a background tint over 150ms (`--ease-snappy`).
- The chevron rotates 180° over 200ms while the popover is open; the popover itself animates via the shared `s02-menu-in`/`s02-menu-out` tiers on `data-open`/`data-closed`.
- Selected chips pop in over 200ms and the `N SELECTED` readout re-keys and pops whenever the count changes (also exposed as `data-count`).
- The example autoplays a calm 2.6s loop of selection stages; it pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.
