# Digest card

A periodic digest header with entries, unread dots, and a Mark-all-read action. Opening an entry marks it read.

## When to use

- Use it for daily/weekly round-ups where read state matters.
- Use `SummaryCard` for one condensed document summary.
- Use `NextSteps` for completable actions extracted from a digest.

## Install

```tsx
import { DigestCard } from "@kumi/ui/digest-card"
```

## Usage

```tsx
<DigestCard
  title="Morning digest"
  periodLabel="Today"
  items={[
    { id: "a", title: "Launch checklist is ready", category: "Release", meta: "Product · 08:12" },
  ]}
  onItemSelect={(item) => openDigestItem(item.id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | `"Digest"` | Digest heading |
| `periodLabel` | `string` | - | Badge, e.g. `"Today"` / `"Week 42"` |
| `subtitle` | `ReactNode` | - | Secondary line under the heading |
| `items` | `DigestItem[]` | - | `{ id, title, meta?, category?, unread? }` |
| `emptyLabel` | `ReactNode` | `"Nothing new in this digest."` | Empty-state copy |
| `markAllReadLabel` | `ReactNode` | `"Mark all read"` | Mark-all button label |
| `onItemSelect` | `(item) => void` | - | Fired when a row is opened |
| `onMarkAllRead` | `(ids: string[]) => void` | - | Fired with the ids it marked read |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or embedded |

Slots: `digest-card`, `digest-card-item` (`data-unread`).

## Accessibility

- Rows are real buttons labelled with the item title and read state; unread is also carried by the `N unread` live count, not color alone.
- The unread count and totals are dotmatrix text announced politely.
- Wraps at 390px.

## Do / don't

- Do seed `unread: false` for entries the user already saw elsewhere.
- Don't make whole rows links to destructive actions — opening a digest item should be safe.
