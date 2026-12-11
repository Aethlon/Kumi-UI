# Ledger Table

Debit and credit journal with running balance and totals footer. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/ledger-table
```

## Usage

```tsx
import { LedgerTable, type LedgerEntry } from "@/components/ui/ledger-table"



const QUEUE: LedgerEntry[] = [
  { id: "e2", date: "2026-12-02", description: "Service fee \u00b7 batch 118", account: "Fees", credit: 120 },
  { id: "e3", date: "2026-12-03", description: "Payout to supplier", account: "Payables", debit: 45.5 },
  { id: "e4", date: "2026-12-04", description: "Refund \u00b7 order 8841", account: "Revenue", debit: 19.99 },
]

export function LedgerTableExample() {
  const [entries, setEntries] = useState<LedgerEntry[]>([
    { id: "e1", date: "2026-12-01", description: "Opening transfer", account: "Cash", credit: 1000 },
  ])
  const next = QUEUE[entries.length - 1]
  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div>
        <button
          type="button"
          disabled={!next}
          onClick={() => next && setEntries((current) => [...current, next])}
          className={cn(
            "rounded-lg bg-primary px-3 py-1.5 text-sm font-normal text-primary-foreground transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
          )}
        >
          {next ? "Post next entry" : "All entries posted"}
        </button>
      </div>
      <LedgerTable entries={entries} openingBalance={250} caption="Operating account \u00b7 December" />
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- IDs, timestamps and numbers use the mono (dotmatrix) face with tabular figures.
- Status is always paired with text — a dot or bar alone is not accessible.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move to interactive cells and controls.

## Motion

- Row hovers and value changes transition colors at duration-micro; numbers never animate layout.
- When a balance figure changes, that figure restages with `s02-pop-in` so the changed cell is obvious; a negative balance also sets `data-closing-negative` and adds a screen-reader "Negative balance" word beside the destructive tone.
- The table scrolls horizontally inside its own container, so nothing overflows at 390px.
- The example posts the next queued entry every 2.6s (then cycles), pauses on hover/focus, and hands over permanently on first interaction.
- Loading placeholders shimmer quietly — motion signals waiting, it never decorates.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`level-meter`](#/docs/level-meter) — Level Meter
- [`line-chart`](#/docs/line-chart) — Line Chart
