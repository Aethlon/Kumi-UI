# Assignee Select

Assignee picker with avatar, name, role, and a dotmatrix presence readout.

## When to use

- Use it for owner/assignee fields where identity (avatar, name, role) prevents wrong-person assignments.
- `presence` is a dot plus text in the readout, never colour alone.
- Do not use it for role-only pickers with no people behind them — use a plain select instead.

## Installation

```bash
npx shadcn@latest add @kumi/assignee-select
```

## Usage

```tsx
import { AssigneeSelect } from "@kumi/ui/assignee-select"

<AssigneeSelect label="Assignee" defaultValue="ava-chen" onValueChange={setAssignee} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `...Option[]` | `DEFAULT_...OPTIONS` | Curated options; pass your own to override the list. |
| `value` / `defaultValue` | `string \| null` | — | Controlled or initial selected value. |
| `onValueChange` | `(value: string \| null) => void` | — | Fired with the next selected value. |
| `label` | `string` | — | Visible field label; also names the trigger. |
| `placeholder` | `string` | — | Shown when nothing is selected. |
| `showReadout` | `boolean` | `true` | Toggles the dotmatrix readout under the trigger. |
| `size` | `"sm" \| "default"` | `"default"` | Trigger density. |
| `disabled` | `boolean` | `false` | Disables the whole control. |

## Variants

`size` (`sm`, `default`) via `assigneeSelectVariants` and the trigger density of the underlying Select.

## Accessibility

- The trigger is a combobox named by `label` (or `aria-label`); arrows, typeahead, `Enter`/`Space`, and `Escape` follow the Base UI select contract.
- Codes and offsets are dotmatrix text, never colour alone, and highlighted items use `data-highlighted` styling.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Motion & touch

- Presence dots (`--rx-emerald` online, `--rx-amber` away, muted offline) always pair with the printed presence word in the readout and a screen-reader-only word in each list option.
- The readout restages with `s02-pop-in` on every selection change; the popup itself follows the shared `Select` menu tier on `data-open`/`data-closed`.
- The example autoplays a 2.6s assignee cycle, pauses on hover/focus, and hands over permanently on first interaction.

## Do / Don't

- Do pass your own `options` when the domain list differs; values stay stable strings.
- Don't pass duplicate option values; the readout resolves by value.
