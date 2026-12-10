# Table Composer

A mini grid editor that builds a Markdown table from editable cells and inserts it into a controlled draft.

## Install

```tsx
import { TableComposer } from "@kumi/ui/table-composer"
```

## Usage

```tsx
const [text, setText] = React.useState("")
<TableComposer value={text} onValueChange={setText} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"Table"` | Visible label for the draft |
| `value` / `defaultValue` | string | `""` | Controlled draft text |
| `onValueChange` | `(value: string) => void` | — | Called on edits and insert |
| `initialRows` / `initialColumns` | number | `3` / `3` | Starting grid size |
| `maxRows` / `maxColumns` | number | `8` / `6` | Stepper limits |
| `defaultHeaderRow` | boolean | `true` | First row becomes the Markdown header |
| `disabled` | boolean | `false` | Disables every control |

## Motion & mobile

- Steppers and the insert action are 44px targets on small screens, press with the shared button tween, and the size badge re-pops (`s02-pop-in`) when the grid resizes.
- The header toggle carries a brand dot plus a check and the printed “Header row” word; inserting reveals an emerald check with “Table inserted · R × C” via a grid-rows tween.
- The grid scrolls horizontally inside its own well (`overscroll-contain`); nothing overflows at 390px.

## Accessibility

- Every cell input has a `Row N column M` label; steppers are named buttons.
- Row/column counts are announced via `aria-live`; the header toggle uses `aria-pressed`.
- Focus rings come from the shared `Input`/`Button` primitives.

## Do / Don't

- Do keep cell text short — this targets Markdown tables, not spreadsheets.
- Don't use it for large datasets; use a data grid component instead.
