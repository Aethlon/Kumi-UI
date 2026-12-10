# Inbox Panel

An inbox triage panel with unread dots and reply, archive, and mark-read actions.

## When to use

- Use it for sustained triage where rows must be answered or archived.
- Do not use it for transient alerts; use notification-panel instead.

## Install

```tsx
import { InboxPanel } from "@kumi/ui/inbox-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | Inbox | Panel heading |
| items | InboxPanelItem[] | - | Seeded threads with sender, subject, time, unread, tag |
| onReply / onArchive / onMarkRead | (item) => void | - | Per-row actions; archive removes the row |
| emptyLabel | string | Inbox zero... | Zero-thread copy |

## Accessibility

- Triggers are real buttons with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`) where a custom control is used.
- Keyboard: Tab reaches interactive rows, Enter/Space activates, Escape closes overlays and returns focus (Base UI).
- Motion is an eased pop/menu tween only (`s02-pop-in`/`s02-pop-out`) and collapses under `prefers-reduced-motion`.
- Panels cap width at `calc(100vw - 2rem)` so they stay usable at 390px.

## Do / Don't

- Do use it for sustained triage where rows must be answered or archived.
- Don't use it for transient alerts; use notification-panel instead.
