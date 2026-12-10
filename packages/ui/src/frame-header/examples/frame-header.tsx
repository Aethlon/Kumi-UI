import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FrameHeader } from "@kumi/ui/frame-header"
import { ArrowsClockwise } from "@phosphor-icons/react"

const META_STAGES = ["#A013F · 08:42", "#A013F · 08:43", "#A013F · 08:44"] as const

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

export default function FrameHeaderExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() =>
    setStage((current) => (current + 1) % META_STAGES.length),
  )
  const meta = META_STAGES[stage]

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]">
        <FrameHeader
          title="Run · nightly-eval"
          description="Instrument strip inside a bordered frame"
          meta={meta}
          actions={
            <Button
              type="button"
              size="sm"
              variant="secondary"
              aria-label="Refresh header meta"
              onClick={() => setStage((current) => (current + 1) % META_STAGES.length)}
              className="min-h-11 sm:min-h-7"
            >
              <ArrowsClockwise data-icon="inline-start" weight="light" />
              Meta
            </Button>
          }
        />
        <p className="px-4 py-3 text-sm font-normal text-muted-foreground">
          Body content sits below the strip; the hairline separates the two.
        </p>
      </div>
      <div className="overflow-hidden rounded-lg border border-border/35 bg-background">
        <FrameHeader variant="quiet" size="sm" title="Quiet strip">
          <span className="font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase">
            No rule · no fill
          </span>
        </FrameHeader>
      </div>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Meta {meta}
      </p>
    </div>
  )
}
