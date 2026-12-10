# Calendar View

A month grid with event dots, previous/next month navigation, and a selectable day whose events list below.

## When to use

- Use it for month-at-a-glance scheduling with light event markers.
- Do not use it for date picking in forms (use `date-picker`) or day agendas (`agenda-view`).

## Install

```tsx
import { CalendarView } from "@kumi/ui/calendar-view"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| events | CalendarViewEvent[] | — | `id`, `date` (`YYYY-MM-DD`), `title`, optional `time`, `tone` |
| month / defaultMonth | string \| Date | current month | Visible month, controlled or initial |
| onMonthChange | (month: "YYYY-MM") => void | — | Called on navigation |
| selectedDate / defaultSelectedDate | string \| null | null | Controlled or initial selected day |
| onSelectDate | (date, events) => void | — | Called when a day is chosen |
| today | string \| Date | today | Overrides "today" (testing, demos) |
| label | string | "Calendar" | Accessible name for the grid group |

Event `tone`: `brand | emerald | amber | rose | sky | violet` — dot colour only; titles carry the meaning.

## Variants

`variant: default | quiet`, `size: sm | md`.

## Accessibility

- Each day is a button labelled with its full date and event count; today carries `aria-current="date"`.
- Month changes are announced via an `aria-live` heading; the day summary is also live.
- At most three dots render per day, with the full count in the label.

## Do / Don't

- Do pass ISO `YYYY-MM-DD` dates — matching is by calendar day.
- Don't rely on dot colour to identify which event is which.
