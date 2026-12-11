import * as React from "react"
import { MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { SummaryTable, type SummaryTableRow } from "@kumi/ui/summary-table"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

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

/* Deterministic autoplay quantity moves, one per 2.6s tick. */
const AUTOPLAY_MOVES: { id: string; delta: number }[] = [
  { id: "l1", delta: 1 },
  { id: "l2", delta: 1 },
  { id: "l1", delta: 1 },
  { id: "l3", delta: -1 },
]

const iconButtonClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none sm:min-h-7 sm:min-w-7"

export function SummaryTableExample() {
  const [lines, setLines] = React.useState(INITIAL)
  const tickRef = React.useRef(0)
  const adjust = (id: string, delta: number) =>
    setLines((current) =>
      current.map((line) => (line.id === id ? { ...line, qty: Math.max(0, line.qty + delta) } : line)),
    )
  const loop = useLivingLoop(() => {
    const move = AUTOPLAY_MOVES[tickRef.current % AUTOPLAY_MOVES.length]
    tickRef.current += 1
    adjust(move.id, move.delta)
  })

  const rows: SummaryTableRow[] = lines.map((line) => ({
    id: line.id,
    values: {
      name: line.name,
      qty: (
        <span className="inline-flex items-center gap-1">
          <button
            type="button"
            aria-label={`Decrease quantity of ${line.name}`}
            className={iconButtonClass}
            onClick={() => {
              loop.handOver()
              adjust(line.id, -1)
            }}
          >
            <Minus size={12} weight="light" aria-hidden />
          </button>
          <span className="min-w-6 text-center font-dotmatrix">{line.qty}</span>
          <button
            type="button"
            aria-label={`Increase quantity of ${line.name}`}
            className={iconButtonClass}
            onClick={() => {
              loop.handOver()
              adjust(line.id, 1)
            }}
          >
            <Plus size={12} weight="light" aria-hidden />
          </button>
        </span>
      ),
      price: `$${line.price.toFixed(2)}`,
      amount: line.qty * line.price,
    },
  }))

  return (
    <div {...loop.loopProps} className="w-full max-w-full">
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
    </div>
  )
}

export default SummaryTableExample
