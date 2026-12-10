import * as React from "react"

import { LivenessMeter } from "@kumi/ui/liveness-meter"

/* Living example: autoplay the primary state change, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (engaged || paused || typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, intervalMs])

  return {
    engaged,
    engage: () => setEngaged(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  }
}

const PRESETS = [98, 82, 41, 70]

export function LivenessMeterExample() {
  const [tick, setTick] = React.useState(0)
  const [manual, setManual] = React.useState<number | null>(null)
  const loop = useLivingLoop(() => setTick((value) => value + 1))
  const value = manual ?? PRESETS[tick % PRESETS.length]!

  return (
    <div className="grid w-full max-w-md gap-3" {...loop.pauseProps}>
      <LivenessMeter
        label="API liveness"
        value={value}
        threshold={95}
        description="Share of successful probes over the last 5 minutes. The tick marks the live threshold."
      />
      <div className="flex flex-wrap items-center gap-2">
        {[100, 97, 82, 41].map((preset) => (
          <button
            key={preset}
            type="button"
            aria-pressed={value === preset}
            onClick={() => {
              loop.engage()
              setManual(preset)
            }}
            className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-background px-2.5 font-dotmatrix text-xs text-foreground tabular-nums transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] aria-pressed:bg-accent motion-reduce:transition-none sm:min-h-8"
          >
            {`${preset}%`}
          </button>
        ))}
      </div>
    </div>
  )
}

export default LivenessMeterExample
