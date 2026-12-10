import * as React from "react"

import { Measure } from "@kumi/ui/measure"

type Size = "sm" | "default" | "wide" | "full"

const LABELS: Record<Size, string> = {
  sm: "34REM · 54CH",
  default: "42REM · 66CH",
  wide: "52REM · 82CH",
  full: "FULL WIDTH",
}

const SIZES: Size[] = ["sm", "default", "wide", "full"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function MeasureDemo() {
  const [size, setSize] = React.useState<Size>("default")
  const loop = useLivingLoop(() =>
    setSize((current) => SIZES[(SIZES.indexOf(current) + 1) % SIZES.length]),
  )

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <Measure size={size}>
        {/* The column snaps; the copy crossfades so the change stays legible. */}
        <p key={size} className="s02-pop-in text-sm font-normal text-muted-foreground">
          Measure keeps long-form text at a readable line length. The default 42rem column lands
          near 66 characters — the range where return sweeps stay easy and paragraphs feel calm
          instead of breathless.
        </p>
      </Measure>
      <div className="flex flex-wrap items-center gap-2">
        {SIZES.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={size === value}
            onClick={() => setSize(value)}
            className="inline-flex h-11 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-[background-color,color,border-color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:h-7"
          >
            {value}
          </button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {LABELS[size]}
        </span>
      </div>
    </div>
  )
}
