# Send button group

A split send control for composers: a primary send button plus a chevron that opens a small menu with *send now* and *schedule for later* actions.

## When to use

- Use it when a composer can either send immediately or queue a message for later.
- Do not use it for generic action menus; use `SplitButton` or `DropdownMenu`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"Send"` | Primary button label |
| sendNowLabel | string | `"Send now"` | Menu item that sends immediately |
| scheduleLabel | string | `"Schedule for later"` | Menu item that schedules |
| disabled | boolean | `false` | Blocks sending and opening the menu |
| loading | boolean | `false` | Shows a spinner and disables both buttons |
| onSend | () => void | - | Primary action and "send now" menu item |
| onSchedule | () => void | - | "Schedule" menu item |
| variant | `"default" \| "quiet"` | `"default"` | Bordered group surface or flush |
| size | `"sm" \| "md"` | `"md"` | Density |

## Accessibility

The chevron exposes `aria-haspopup="menu"` and `aria-expanded`; the popup is a `role="menu"` with `menuitem` children, closes on Escape and on outside pointer down, and every control keeps a visible focus ring.

## Do / don't

- Do keep the primary action the most common one (send now).
- Do not add destructive items to this menu; keep it a send-speed choice.
