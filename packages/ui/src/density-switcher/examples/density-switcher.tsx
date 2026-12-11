import * as React from "react"

import { DensitySwitcher, type Density } from "@kumi/ui/density-switcher"

const ROWS = ["Alpha run", "Beta build", "Gamma check"]
const ORDER: Density[] = ["comfortable", "cozy", "compact"]
const PAD: Record<Density, string> = {
  comfortable: "px-3 py-3",
  cozy: "px-3 py-2",
  compact: "px-3 py-1",
}

/* Living preview: a calm autoplay that cycles the density. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function DensitySwitcherExample() {
  const [density, setDensity] = React.useState<Density>("comfortable")
  const loop = useLivingLoop(() => {
    setDensity((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]!)
  })

  return (
    <div {...loop} className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <DensitySwitcher value={density} onValueChange={setDensity} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          DENSITY · {density.toUpperCase()}
        </span>
      </div>
      <ul className="grid min-w-0 gap-1">
        {ROWS.map((row) => (
          <li
            key={row}
            className={`rounded-lg border border-border/35 bg-card text-sm font-normal text-foreground transition-[padding] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none ${PAD[density]}`}
          >
            {row}
          </li>
        ))}
      </ul>
      <DensitySwitcher size="sm" label="Small density" />
    </div>
  )
}
