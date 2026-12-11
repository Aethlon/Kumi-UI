import * as React from "react"
import { MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { CounterCard } from "@kumi/ui/counter-card"

const BASELINE = 1000
const VALUES = [1284, 1534, 1034, 1784] as const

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

export default function CounterCardDemo() {
  const [value, setValue] = React.useState(1284)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % VALUES.length
    setValue(VALUES[indexRef.current])
  })
  const delta = ((value - BASELINE) / BASELINE) * 100

  return (
    <div {...loop.loopProps} className="flex flex-col items-start gap-4">
      <CounterCard
        label="Active runs"
        value={value}
        delta={Math.round(delta * 10) / 10}
        deltaLabel="vs. baseline"
        footer={
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            baseline 1000
          </span>
        }
      />
      <div className="flex gap-2">
        <button
          type="button"
          aria-label="Decrease active runs by 250"
          onClick={() => {
            loop.handOver()
            setValue((v) => Math.max(0, v - 250))
          }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
        >
          <Minus size={14} weight="light" aria-hidden />
          250
        </button>
        <button
          type="button"
          aria-label="Increase active runs by 250"
          onClick={() => {
            loop.handOver()
            setValue((v) => v + 250)
          }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
        >
          <Plus size={14} weight="light" aria-hidden />
          250
        </button>
      </div>
    </div>
  )
}
