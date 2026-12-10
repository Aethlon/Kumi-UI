# Popover

Anchored floating surface with a header and description. Built on the Base UI
Popover, so focus, Escape, outside press and positioning come from the primitive.

## Installation

```bash
npx shadcn@latest add @kumi/popover
```

## Usage

```tsx
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@kumi/ui/popover"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Open popover
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Coordinate buffer</PopoverTitle>
          <PopoverDescription>Copy grid coordinates.</PopoverDescription>
        </PopoverHeader>
        <Button size="sm">Copy coordinates</Button>
      </PopoverContent>
    </Popover>
  )
}
```

## API

- `Popover` - root; forwards `open`, `defaultOpen`, `onOpenChange`, `modal`.
- `PopoverTrigger` - trigger button; renders `aria-haspopup="dialog"` and
  `aria-expanded`.
- `PopoverContent` - portal + positioner + popup; accepts `align`, `side`,
  `alignOffset`, `sideOffset`, `initialFocus`, `finalFocus`.
- `PopoverClose` - primitive close button (also required for Base UI's modal
  focus trap).
- `PopoverHeader`, `PopoverTitle`, `PopoverDescription` - labelled content.

## Accessibility

- The popup is a `dialog` labelled by `PopoverTitle` and described by
  `PopoverDescription`.
- `Escape` closes and returns focus to the trigger; outside press dismisses a
  non-modal popover.
- Focus enters the popup on open and returns to the trigger on close; pass
  `initialFocus={false}` or a function to change the policy.
- The popup is capped at `calc(100vw - 2rem)` and `--available-height`, with
  internal scroll at 390px.

## Motion

Menu-tier staged motion (`s02-menu-in` / `s02-menu-out`) driven by
`data-open` / `data-closed`, anchored with `--transform-origin`, and collapsed
to an instant end state under `prefers-reduced-motion`.

## When to use

- Focused decisions and contextual detail.
- Prefer popovers for quick looks; dialogs when the task blocks.

## When not to use

- For persistent content - overlays dismiss; put it in the layout.

## Related

- [`tooltip`](#/docs/tooltip) - Tooltip
- [`hover-card`](#/docs/hover-card) - Hover card
