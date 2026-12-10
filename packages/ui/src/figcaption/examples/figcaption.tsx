import * as React from "react"

import { Figcaption } from "@kumi/ui/figcaption"
import { Figure } from "@kumi/ui/figure"

const ALIGN_STAGES = ["start", "center", "end"] as const
type Align = (typeof ALIGN_STAGES)[number]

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

export default function FigcaptionDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() =>
    setStage((current) => (current + 1) % ALIGN_STAGES.length),
  )
  const align: Align = ALIGN_STAGES[stage]

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <Figure variant="framed">
        <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-lg bg-muted">
          <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
            Chart / sync latency
          </span>
          <span className="max-w-[28ch] text-center text-xs font-normal text-muted-foreground">
            The caption below labels this figure for assistive tech.
          </span>
        </div>
        <Figcaption align={align}>
          <span className="font-dotmatrix">FIG. 02</span>
          <span className="min-w-0 flex-1">
            Median sync latency fell after incremental indexing shipped.
          </span>
          <a
            href="#figcaption-preview"
            onClick={(event) => event.preventDefault()}
            className="shrink-0 text-xs text-muted-foreground underline underline-offset-4 transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            Source
          </a>
        </Figcaption>
      </Figure>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Caption {align}
      </p>
    </div>
  )
}
