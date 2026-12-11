# Audit Trail

A chronological trail of `AuditCardPro` entries on a timeline rail, with kind filters and progressive disclosure.

## Installation

```bash
npx shadcn@latest add @kumi/audit-trail
```

## Usage

```tsx
import { AuditTrail } from "@kumi/ui/audit-trail"

<AuditTrail
  entries={[
    { id: "e1", actor: { name: "Mara Jensen" }, action: "created dataset", target: "cohort_q3", timestamp: "2026-09-14 · 08:42", hash: "sha256 · 9f2c…a41b", kind: "creation" },
    { id: "e2", actor: { name: "Priya Nair" }, action: "approved export", target: "cohort_q3.csv", timestamp: "2026-09-14 · 09:15", hash: "sha256 · b3e8…19f0", kind: "approval", status: "verified" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `description` | string | `"Audit trail"` / — | Panel heading area |
| `entries` | `AuditTrailEntry[]` | required | Rendered in array order; each entry is an `AuditCardPro` |
| `variant` / `size` | cva variants | `default` | `default \| muted \| quiet`; `sm \| default \| lg` |

`AuditTrailKind` is `"creation" | "change" | "export" | "approval" | "flag" | "system"` and drives both the rail dot and the filter chips. Entries without a `hash` render a pending placeholder.

## Behaviour

- Filter chips narrow the trail by kind (`aria-pressed` toggles).
- Only the first five matching entries show until “Show more” is pressed.
- Each card keeps its own inline hash-verification toggle.

## Accessibility

- Entries are an ordered list; the rail is decorative (`aria-hidden`).
- Filters are real toggle buttons with visible focus rings.
- Motion respects `prefers-reduced-motion`. Entries stagger in when a filter widens or more are shown; filter chips are at least 44px tall on touch widths.
