import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { SummaryTable, type SummaryTableRow } from "@kumi/ui/summary-table"

interface Line {
  id: string
  name: string
  qty: number
  price: number
}

const INITIAL: Line[] = [
  { id: "l1", name: "Thermal paste \u00b7 10 g", qty: 24, price: 4.5 },
  { id: "l2", name: "M3 screws \u00b7 box of 200", qty: 6, price: 11.25 },
  { id: "l3", name: "Conveyor belt segment", qty: 2, price: 96 },
]

const iconButtonClass =
  "inline-flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"

export function SummaryTableExample() {
  const [lines, setLines] = useState(INITIAL)
  const adjust = (id: string, delta: number) =>
    setLines((current) =>
      current.map((line) => (line.id === id ? { ...line, qty: Math.max(0, line.qty + delta) } : line)),
    )

  const rows: SummaryTableRow[] = lines.map((line) => ({
    id: line.id,
    values: {
      name: line.name,
      qty: (
        <span className="inline-flex items-center gap-1">
          <button type="button" aria-label={`Decrease quantity of ${line.name}`} className={iconButtonClass} onClick={() => adjust(line.id, -1)}>
            <Minus size={12} weight="light" aria-hidden />
          </button>
          <span className="min-w-6 text-center font-dotmatrix">{line.qty}</span>
          <button type="button" aria-label={`Increase quantity of ${line.name}`} className={iconButtonClass} onClick={() => adjust(line.id, 1)}>
            <Plus size={12} weight="light" aria-hidden />
          </button>
        </span>
      ),
      price: `$${line.price.toFixed(2)}`,
      amount: line.qty * line.price,
    },
  }))

  return (
    <SummaryTable
      caption="Order lines \u00b7 adjust quantity to see totals move"
      columns={[
        { key: "name", label: "Item" },
        { key: "qty", label: "Qty", align: "center" },
        { key: "price", label: "Unit price", align: "right", format: "currency" },
        { key: "amount", label: "Amount", align: "right", format: "currency" },
      ]}
      rows={rows}
      totals={{ amount: lines.reduce((sum, line) => sum + line.qty * line.price, 0) }}
      totalLabel="Order total"
    />
  )
}

export default SummaryTableExample
