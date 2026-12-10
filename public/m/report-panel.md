# Report panel

A full report read in place: table-of-contents navigation, a scrolling reading pane for the active section, and Previous/Next stepping.

## When to use

- Use it to present a report's sections without leaving the page.
- Use `ReportCard` for a document tile in a library list.
- Use `SummaryPanel` for a short tabbed summary instead of a full report.

## Install

```tsx
import { ReportPanel } from "@kumi/ui/report-panel"
```

## Usage

```tsx
<ReportPanel
  title="Q3 revenue audit"
  sections={[
    { id: "exec", title: "Executive summary", body: <p>…</p>, meta: "Page 1" },
    { id: "findings", title: "Findings", body: <p>…</p> },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | `"Report"` | Panel heading |
| `subtitle` | `ReactNode` | - | Secondary line under the heading |
| `sections` | `ReportSection[]` | - | `{ id, title, body, meta? }` in reading order |
| `activeId` / `defaultActiveId` | `string` | - | Controlled / initial active section |
| `emptyLabel` | `ReactNode` | `"No report sections yet."` | Empty-state copy |
| `onSectionChange` | `(id: string) => void` | - | Fired on TOC, Previous, and Next navigation |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or embedded |

Slots: `report-panel`, `report-panel-nav-item`, `report-panel-body`. The `Section N/M` badge tracks position.

## Accessibility

- TOC items are buttons with `aria-current` on the active section; the reading pane is focusable (`tabIndex={0}`) and labelled per section.
- Previous/Next disable at the ends instead of wrapping silently.
- The pane caps at `max-h-80`/`sm:max-h-96` and scrolls; navigation stacks above it at 390px.

## Do / don't

- Do keep section bodies as flowing text — tables belong in the data layer.
- Don't nest interactive controls inside `body` that fight the pane's scroll.
