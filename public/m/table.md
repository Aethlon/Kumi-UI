import { Badge } from "@kumi/ui/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@kumi/ui/table"

# Table

Table is the semantic data grid for rows and columns: relays, runs, records. It renders real table elements — table, thead, th, td — wrapped in a horizontally scrolling container, with micro uppercase headers and tabular numerals baked in.

Use Table for comparable records a user scans, compares, or selects. For a summary of one record use Card; for a feed of events use a list or activity stream instead of forcing rows into columns.

## Installation

```bash
npx shadcn@latest add @kumi/table
```

## Usage

```tsx
import { Badge } from "@kumi/ui/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@kumi/ui/table"
const RELAYS = [
  { id: "#A013F", name: "Reflow oven M2", state: "ONLINE", uptime: "99.2%" },
  { id: "USR-2291", name: "Lathe spindle", state: "MIRROR", uptime: "87.4%" },
  { id: "#B77C2", name: "Conveyor belt 4", state: "ONLINE", uptime: "100.0%" },
]

<Table>
  <TableCaption>Relay telemetry, refreshed every 30s.</TableCaption>
  <TableHeader>
    <TableRow><TableHead>Relay</TableHead><TableHead>Name</TableHead><TableHead>State</TableHead><TableHead>Uptime</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    {RELAYS.map((relay) => (
      <TableRow key={relay.id}>
        <TableCell className="font-dotmatrix">{relay.id}</TableCell>
        <TableCell className="text-foreground">{relay.name}</TableCell>
        <TableCell><Badge variant={relay.state === "ONLINE" ? "default" : "secondary"}>{relay.state}</Badge></TableCell>
        <TableCell className="font-dotmatrix">{relay.uptime}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
```

<div className="mt-6">
  <Table>
    <TableCaption>Relay telemetry, refreshed every 30s.</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Relay</TableHead>
        <TableHead>Name</TableHead>
        <TableHead>State</TableHead>
        <TableHead>Uptime</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell className="font-dotmatrix">#A013F</TableCell>
        <TableCell className="text-foreground">Reflow oven M2</TableCell>
        <TableCell><Badge>ONLINE</Badge></TableCell>
        <TableCell className="font-dotmatrix">99.2%</TableCell>
      </TableRow>
      <TableRow>
        <TableCell className="font-dotmatrix">USR-2291</TableCell>
        <TableCell className="text-foreground">Lathe spindle</TableCell>
        <TableCell><Badge variant="secondary">MIRROR</Badge></TableCell>
        <TableCell className="font-dotmatrix">87.4%</TableCell>
      </TableRow>
      <TableRow>
        <TableCell className="font-dotmatrix">#B77C2</TableCell>
        <TableCell className="text-foreground">Conveyor belt 4</TableCell>
        <TableCell><Badge>ONLINE</Badge></TableCell>
        <TableCell className="font-dotmatrix">100.0%</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</div>

## API

- `Table` — the root element. Wraps the table in an `overflow-x-auto` container so wide tables scroll instead of breaking layout. `className` applies to the table element itself.
- `TableHeader`, `TableBody`, `TableFooter` — the `thead`, `tbody`, and `tfoot` sections. Footer inherits the base font weight.
- `TableHead` — a `th` with the micro style: uppercase mono labels. Native `th` props such as `scope` forward through.
- `TableCell` — a `td` with tabular numerals. Add `font-dotmatrix` via `className` for IDs, timestamps, and percentages.
- `TableRow` — a `tr` with a hover wash. Set `data-state="selected"` for the brand-tinted selected row.
- `TableCaption` — the `caption` element, rendered below the table in small muted text. Use it for refresh cadence or source notes. All parts accept `className` and forward native element props.

## Accessibility

- Table is built on semantic elements, so assistive tech gets row and column structure for free. Add `scope="col"` to header cells and a `TableCaption` describing the dataset and how fresh it is.
- Selection must not ride on tint alone: pair `data-state="selected"` with a checkbox cell carrying an `aria-label`, or `aria-selected` where the row role allows it.
- The scroll container keeps overflowing columns reachable without squeezing text. Avoid `tabIndex` hacks on the table itself — put focusable controls in cells, where they belong.

## Motion

- Row hover is a 200ms background wash with the snappy ease; the selected tint uses the same transition.
- There is no mount animation — tables appear instantly. If rows stream in, animate the container's opacity rather than each row.

## Interaction

- Rows tween their hover, focus-within and selected backgrounds. A row given onClick becomes a pointer row with a press tint and data-interactive; the container owns horizontal scrolling at narrow widths.

## When to use

- Comparable records: telemetry, run history, settings matrices.
- Rows the user scans, compares, or selects with checkboxes.
- Datasets that need a caption, header labels, and a footer total.

## When not to use

- One-off summaries — use Card or Stat.
- Event feeds and transcripts — use a list or activity stream.
- Page layout grids — use divs with spacing, not table cells.
