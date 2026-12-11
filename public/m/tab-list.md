# Tab List

Items-driven tablist wrapper over the Tabs primitive, with optional panels matched by id.

## When to use

- Use it when tabs are data (id + label) rather than hand-composed markup.
- Use the raw Tabs primitive when you need fully custom trigger or panel composition; pass `children` here for that case.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | TabListItem[] | required | `{ id, label, icon?, disabled? }` per tab |
| panels | TabListPanel[] | - | `{ id, content }` rendered in place of `children` |
| value | string | - | Controlled active tab id |
| defaultValue | string | - | Initial active tab id when uncontrolled |
| onValueChange | (value: string) => void | - | Fired when the active tab changes |
| variant | "default" \| "line" | "default" | TabsList visual treatment |
| orientation | "horizontal" \| "vertical" | "horizontal" | List direction |

## Variants

- `default` - pill well list. `line` - underline list with wider spacing.
- Vertical orientation docks the list beside the panels.

## Accessibility

- Full Tabs contract inherited from Base UI: arrow-key traversal, Home/End, `aria-selected`, focus ring on every trigger.
- Disabled items render as disabled tabs and are skipped by activation.

## Do / Don't

- Do keep tab labels short; the list scrolls horizontally instead of wrapping.
- Don't nest a second tablist inside a panel without its own label.


## Motion and touch

Panels fade in on switch (200ms eased, instant under reduced motion); triggers are owned by Tabs and carry 44px touch targets.
