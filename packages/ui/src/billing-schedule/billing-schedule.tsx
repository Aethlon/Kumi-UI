import * as React from "react"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { cn } from "@kumi/utils"

interface BillingProduct {
  id: string
  name: string
  monthly: number
  qty: number
}

function BillingSchedule({
  initialProducts = [
    { id: "p1", name: "Agent worker seats", monthly: 45, qty: 12 },
    { id: "p2", name: "Dedicated eval sandbox", monthly: 180, qty: 2 },
  ],
  className,
}: {
  initialProducts?: BillingProduct[]
  className?: string
}) {
  const [startDate, setStartDate] = React.useState("2027-01-01")
  const [months, setMonths] = React.useState(12)
  const [discountPct, setDiscountPct] = React.useState(10)
  const [minimumMonthly, setMinimumMonthly] = React.useState(500)
  const [products, setProducts] = React.useState<BillingProduct[]>(initialProducts)

  const grossMonthly = products.reduce((sum, p) => sum + p.monthly * p.qty, 0)
  const discountedMonthly = Math.max(
    minimumMonthly,
    Math.round(grossMonthly * (1 - discountPct / 100)),
  )
  const contractTotal = discountedMonthly * months

  return (
    <section
      data-slot="billing-schedule"
      aria-label="Billing phase builder"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">Billing phase</p>
        <p aria-live="polite" className="font-dotmatrix text-sm text-foreground tabular-nums">
          ${discountedMonthly.toLocaleString()}/MO · ${contractTotal.toLocaleString()} TOTAL
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 max-sm:[&_input]:min-h-11 sm:grid-cols-4">
        <label className="grid gap-1 text-xs text-muted-foreground">
          <span>Start</span>
          <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="font-dotmatrix text-xs" />
        </label>
        <label className="grid gap-1 text-xs text-muted-foreground">
          <span>Months</span>
          <Input type="number" min={1} max={36} value={months} onChange={(e) => setMonths(Math.max(1, Number(e.target.value) || 1))} className="font-dotmatrix text-xs" />
        </label>
        <label className="grid gap-1 text-xs text-muted-foreground">
          <span>Discount %</span>
          <Input type="number" min={0} max={80} value={discountPct} onChange={(e) => setDiscountPct(Math.max(0, Math.min(80, Number(e.target.value) || 0)))} className="font-dotmatrix text-xs" />
        </label>
        <label className="grid gap-1 text-xs text-muted-foreground">
          <span>Floor $/mo</span>
          <Input type="number" min={0} step={50} value={minimumMonthly} onChange={(e) => setMinimumMonthly(Math.max(0, Number(e.target.value) || 0))} className="font-dotmatrix text-xs" />
        </label>
      </div>

      <ul className="grid gap-1.5">
        {products.map((product) => (
          <li
            key={product.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 text-xs transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/60 focus-within:bg-muted/60"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-foreground">{product.name}</p>
              <p className="font-dotmatrix text-muted-foreground">
                ${product.monthly}/unit
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                size="icon-xs"
                variant="ghost"
                className="size-11 shrink-0 touch-manipulation active:scale-[0.98] sm:size-6"
                aria-label={`Decrease ${product.name}`}
                onClick={() =>
                  setProducts((prev) =>
                    prev.map((p) =>
                      p.id === product.id ? { ...p, qty: Math.max(0, p.qty - 1) } : p,
                    ),
                  )
                }
              >
                -
              </Button>
              <span key={product.qty} className="s02-pop-in inline-block w-7 text-center font-dotmatrix text-foreground tabular-nums motion-reduce:animate-none">
                {product.qty}
              </span>
              <Button
                size="icon-xs"
                variant="ghost"
                className="size-11 shrink-0 touch-manipulation active:scale-[0.98] sm:size-6"
                aria-label={`Increase ${product.name}`}
                onClick={() =>
                  setProducts((prev) =>
                    prev.map((p) =>
                      p.id === product.id ? { ...p, qty: p.qty + 1 } : p,
                    ),
                  )
                }
              >
                +
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export { BillingSchedule }
export type { BillingProduct }
