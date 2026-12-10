# Notification Panel

A bell popover listing notifications with unread dots and mark-read actions.
Built on the Base UI Popover.

## When to use

- Use it behind a bell in app headers for transient notifications.
- Do not use it as the permanent inbox; use `inbox-panel` for sustained triage.

## Install

```tsx
import { NotificationPanel } from "@kumi/ui/notification-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `triggerLabel` / `title` | string | `Notifications` | Bell trigger (shows unread count) and panel heading |
| `items` | NotificationPanelItem[] | - | Seeded rows with title, time, unread |
| `onMarkRead` / `onMarkAllRead` | fn | - | Read-state callbacks |
| `onItemClick` | `(item) => void` | - | Row activation |
| `emptyLabel` | string | `All caught up.` | Zero-item copy |
| `align` / `side` | enum | `end` / `bottom` | Anchor placement |

## Accessibility

- The trigger is a labelled button (`Notifications, N unread`) with
  `aria-haspopup="dialog"` and `aria-expanded`.
- Rows are buttons; mark-read controls have item-specific labels.
- Escape closes and restores focus to the trigger; outside press closes.
- Non-modal: pointer opens keep focus on the trigger, keyboard opens move focus
  into the list.
- The list is capped to `--available-height` and scrolls internally at 390px;
  controls reach 44px on phones.

## Motion

Menu-tier staged motion (`s02-menu-in` / `s02-menu-out`) anchored to the trigger
side with 30ms list stagger, collapsing under `prefers-reduced-motion`.

## Do / Don't

- Do use it for transient notifications.
- Don't use it for long-lived triage queues.
