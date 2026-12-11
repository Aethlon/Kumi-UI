# Form Group

Fieldset-like grouping for related controls (a set of checkboxes, radios, or toggles) with a legend and description.

## Install

```tsx
import { FormGroup } from "@kumi/ui/form-group"
```

## Usage

```tsx
<FormGroup legend="Email notifications" description="Choose what lands in your inbox.">
  {/* related controls */}
</FormGroup>
```

## When to use

- Use when several controls answer one question together.
- Do not use to group unrelated fields — use `FormSection` for a whole topic block.
- For native radio groups, a real `<fieldset>`/`<legend>` in your markup is equally valid; `FormGroup` is the styled, labelled equivalent.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `legend` | `ReactNode` | — | Accessible name of the group |
| `legendId` / `descriptionId` | `string` | generated | Explicit ids for the legend / description elements |
| `description` | `ReactNode` | — | Supporting copy referenced by `aria-describedby` |
| `variant` | `"default" \| "quiet"` | `"default"` | Bordered well or bare block |
| `size` | `"sm" \| "default"` | `"default"` | Padding and rhythm |
| `children` | `ReactNode` | — | Grouped controls |
| `className` | `string` | — | Merged after the variant classes |

All native `<div>` attributes are forwarded; explicit `aria-labelledby` / `aria-describedby` props win over the generated ones.

## Accessibility

- Renders `role="group"` labelled by the legend (`aria-labelledby`) and described by the description (`aria-describedby`).
- Individual controls inside keep their own labels — the group name supplements, never replaces, them.

## Do / Don't

- Do write the legend as the question the controls answer ("Email notifications").
- Don't put a single control in a group.

## Motion & state

The group exposes `data-has-legend`, `data-has-description`, and `data-variant`, and the description tweens in with `s02-pop-in` when its text changes — state changes stay eased (`--ease-snappy` on the surface) and collapse under `prefers-reduced-motion`. The example autoplays a calm 2.6s cycle through notification selections (44px label rows, ON/OFF printed state), pauses on hover/focus, and hands over permanently on first interaction.
