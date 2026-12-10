import * as React from "react"

import { RangeBar } from "@kumi/ui/range-bar"

const PRICES = [
  12, 24, 39, 49, 59, 74, 89, 99, 119, 129, 149, 169, 179, 199, 219, 249, 269, 299, 329, 349,
  379, 399, 429, 459, 489,
]

const PRESETS: { label: string; range: [number, number] }[] = [
  { label: "All budgets", range: [0, 500] },
  { label: "Up to $150", range: [0, 150] },
  { label: "$150 - $350", range: [150, 350] },
  { label: "$350+", range: [350, 500] },
]

function RangeBarExample() {
  const [range, setRange] = React.useState<[number, number]>([0, 500])
  const inRange = PRICES.filter((price) => price >= range[0] && price <= range[1]).length

  return (
    <div className="grid w-full max-w-xl gap-4">
      <RangeBar
        label="Price range"
        value={range}
        onValueChange={setRange}
        min={0}
        max={500}
        step={10}
        formatValue={(v) => `$${v}`}
        marks={[
          { value: 150, label: "Starter" },
          { value: 350, label: "Pro" },
        ]}
      />
      <div className="flex flex-wrap items-center gap-2">
        {PRESETS.map((preset) => {
          const active = range[0] === preset.range[0] && range[1] === preset.range[1]
          return (
            <button
              key={preset.label}
              type="button"
              aria-pressed={active}
              onClick={() => setRange(preset.range)}
              className={
                active
                  ? "rounded-lg border border-border/35 bg-foreground px-2.5 py-1.5 text-xs font-normal text-background transition-colors duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  : "rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              }
            >
              {preset.label}
            </button>
          )
        })}
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {inRange}/{PRICES.length} products in range
        </span>
      </div>
    </div>
  )
}

export { RangeBarExample }
export default RangeBarExample
