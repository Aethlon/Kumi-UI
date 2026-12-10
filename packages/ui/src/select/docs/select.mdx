import { Label } from "@kumi/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@kumi/ui/select"

# Select

Select is a single-choice dropdown built on the Base UI select primitive. The trigger matches the Input surface — a soft muted fill with a chevron that rotates when open — and the popup opens below it on the popover surface with the surface shadow, keyboard navigation, and typeahead handled by the primitive.

Use Select when the user must pick exactly one value from a known, bounded set: a poll interval, a region, a status, or a sort order. The chosen value is controlled with `value` and `onValueChange`, or left uncontrolled with `defaultValue`.

## Installation

```bash
npx shadcn@latest add @kumi/select
```

## Usage

```tsx
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@kumi/ui/select"

<Select defaultValue="hourly">
  <SelectTrigger className="w-fit"><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Poll rate</SelectLabel>
      <SelectItem value="hourly">Hourly</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>
```

<div className="mt-6 grid max-w-xs gap-2">
  <Label id="mdx-select-interval-label">Poll interval</Label>
  <Select defaultValue="hourly">
    <SelectTrigger aria-labelledby="mdx-select-interval-label" className="w-fit"><SelectValue placeholder="Choose an interval" /></SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Poll rate</SelectLabel>
        <SelectItem value="realtime">Realtime</SelectItem>
        <SelectItem value="minute">Per minute</SelectItem>
        <SelectItem value="hourly">Hourly</SelectItem>
        <SelectItem value="daily">Daily</SelectItem>
      </SelectGroup>
      <SelectSeparator />
      <SelectGroup>
        <SelectLabel>Metering</SelectLabel>
        <SelectItem value="batched">Batched at close</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
  <p className="font-dotmatrix text-xs text-muted-foreground">SELECTED / HOURLY</p>
</div>

Keep item labels short and parallel. Group related options with `SelectGroup` and `SelectLabel`, and separate genuinely different groups with `SelectSeparator`.

## API

- `Select` — the root (Base UI `Select.Root`). Controlled with `value` / `onValueChange`, uncontrolled with `defaultValue`; `disabled` disables the whole control.
- `SelectTrigger` — the button showing the current value. `size` is `default` (36px) or `sm` (32px). The chevron is built in and rotates on open.
- `SelectValue` — renders the selected item text inside the trigger. Accepts `placeholder` shown when nothing is selected.
- `SelectContent` — the popup panel. `side`, `sideOffset`, `align`, `alignOffset`, and `alignItemWithTrigger` forward to the positioner; defaults are `bottom`, `6`, `start`, `0`, and `false`.
- `SelectGroup` and `SelectLabel` — group related items and label the group in the data face, uppercase micro type.
- `SelectItem` — one option. Requires a `value`; `disabled` mutes and removes it from pointer interaction. The selected item shows a check.
- `SelectSeparator` — a hairline divider between groups inside the popup.
- `SelectScrollUpButton` / `SelectScrollDownButton` — scroll arrows rendered automatically at the popup edges for long lists.

## Accessibility notes

- Label the control with a visible `Label` or `aria-label`; the trigger carries the accessible name and reports the selected value.
- Arrow keys move through items, `Home`/`End` jump to the ends, typing jumps by first letter, `Enter`/`Space` selects, and `Escape` closes — all handled by the Base UI primitive.
- Set `aria-invalid` on the root or trigger for validation errors, and describe the error with `aria-describedby` on the trigger.
- Disabled items are announced as disabled and skipped by keyboard navigation; never rely on colour alone to convey the selected state — the check indicator does that too.

## Motion notes

- The trigger chevron rotates 180° over 200ms with `ease-snappy`, and the fill lifts on hover, open, and focus.
- The popup enters and exits with the `s02-menu-in` / `s02-menu-out` utilities on `data-open` / `data-closed`, and items stagger in with `s02-list-in` — eased tweens only, no spring.
- The check indicator in the selected item pops in with `s02-check-pop`. Highlighted items shift 2px and light up on `data-active`.
- All motion respects the global `prefers-reduced-motion` block; the popup still opens and closes instantly.

## When to use / When not to use

**Use Select when** there is a bounded set of options, the user picks exactly one, and space is tight — form fields, filters, and settings rows.

**Do not use Select when** options are searchable or number in the dozens — use Command with a combobox pattern instead. For two or three visible choices, render them directly as radio-style buttons or Tabs so the options are scannable without opening anything.

## Micro-interactions

- The trigger presses at scale(0.98) over 120ms, is 44px tall on touch widths, and its chevron rotates on open.
- Items highlight with a 2px translate plus accent fill over 150ms (`data-highlighted`), press at scale(0.98), and are 44px rows on touch widths. The selected check pops in over 250ms.
- When `aria-invalid` becomes true, the trigger shakes once (\<=200ms, `data-shaking`) - never on mount, never looping, and skipped under `prefers-reduced-motion`.