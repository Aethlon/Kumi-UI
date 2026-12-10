import * as React from "react"

import { Figcaption } from "@kumi/ui/figcaption"
import { Figure } from "@kumi/ui/figure"

type Align = "start" | "center" | "end"
type Variant = "default" | "framed"

const STAGES: { variant: Variant; align: Align }[] = [
  { variant: "framed", align: "start" },
  { variant: "framed", align: "center" },
  { variant: "default", align: "end" },
]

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

export default function FigureDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % STAGES.length))
  const { variant, align } = STAGES[stage]

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <Figure variant={variant} align={align}>
        <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-lg bg-muted">
          <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
            Media / 16:10
          </span>
          <span className="max-w-[30ch] text-center text-xs font-normal text-muted-foreground">
            Replace this well with an image, chart or video.
          </span>
        </div>
        <Figcaption>
          <span className="font-dotmatrix">FIG. 01</span>
          <span className="min-w-0 flex-1">
            Returns by quarter, indexed to an 8-quarter window.
          </span>
          <a
            href="#figure-preview"
            onClick={(event) => event.preventDefault()}
            className="shrink-0 text-xs text-muted-foreground underline underline-offset-4 transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            Source
          </a>
        </Figcaption>
      </Figure>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {variant} / align {align}
      </p>
    </div>
  )
}
