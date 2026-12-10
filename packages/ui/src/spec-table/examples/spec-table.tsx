import { useState } from "react"

import { SpecTable, type SpecTableRow } from "@kumi/ui/spec-table"
import { cn } from "@kumi/utils"

const PRODUCTS: Record<string, { label: string; rows: SpecTableRow[] }> = {
  oven: {
    label: "Reflow oven M2",
    rows: [
      { id: "dim", name: "Dimensions", value: "820 \u00d7 640 \u00d7 510", unit: "mm", note: "Includes conveyor extension; depth grows by 240 mm with the extended belt." },
      { id: "weight", name: "Dry weight", value: "86.4", unit: "kg" },
      { id: "power", name: "Peak draw", value: "2,400", unit: "W", note: "Measured at full zone load over a 10 minute soak." },
      { id: "zones", name: "Heating zones", value: "8 + cooling", unit: "\u2014" },
    ],
  },
  lathe: {
    label: "Lathe spindle \u00b7 S2",
    rows: [
      { id: "speed", name: "Spindle speed", value: "40 \u2013 4,200", unit: "rpm", note: "Constant torque below 800 rpm; constant power above." },
      { id: "bore", name: "Through bore", value: "52", unit: "mm" },
      { id: "runout", name: "Runout", value: "0.004 max", unit: "mm" },
    ],
  },
}

export function SpecTableExample() {
  const [active, setActive] = useState<keyof typeof PRODUCTS>("oven")
  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Product">
        {Object.entries(PRODUCTS).map(([key, product]) => (
          <button
            key={key}
            type="button"
            aria-pressed={active === key}
            onClick={() => setActive(key as keyof typeof PRODUCTS)}
            className={cn(
              "rounded-md px-2.5 py-1.5 text-sm font-normal transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none",
              active === key ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            {product.label}
          </button>
        ))}
      </div>
      <SpecTable rows={PRODUCTS[active].rows} caption={PRODUCTS[active].label} />
    </div>
  )
}

export default SpecTableExample
