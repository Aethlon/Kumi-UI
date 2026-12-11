import * as React from "react"

import { SpecTable, type SpecTableRow } from "@kumi/ui/spec-table"
import { cn } from "@kumi/utils"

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

const KEYS = Object.keys(PRODUCTS)

export function SpecTableExample() {
  const [active, setActive] = React.useState<keyof typeof PRODUCTS>("oven")
  const loop = useLivingLoop(() => {
    setActive((current) => {
      const next = KEYS[(KEYS.indexOf(current) + 1) % KEYS.length]
      return next as keyof typeof PRODUCTS
    })
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-full flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Product">
        {Object.entries(PRODUCTS).map(([key, product]) => (
          <button
            key={key}
            type="button"
            aria-pressed={active === key}
            onClick={() => {
              loop.handOver()
              setActive(key as keyof typeof PRODUCTS)
            }}
            className={cn(
              "inline-flex min-h-11 items-center rounded-md px-3 py-1.5 text-sm font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none sm:min-h-9",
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
