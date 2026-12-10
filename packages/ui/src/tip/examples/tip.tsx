import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Tip } from "@kumi/ui/tip"

const VARIANTS = ["default", "outline", "quiet"] as const
type TipVariant = (typeof VARIANTS)[number]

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

export default function TipExample() {
  const [variant, setVariant] = React.useState<TipVariant>("default")
  const [applied, setApplied] = React.useState(false)
  const loop = useLivingLoop(() => {
    setVariant(
      (current) => VARIANTS[(VARIANTS.indexOf(current) + 1) % VARIANTS.length],
    )
    setApplied(false)
  })

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <Tip
        key={variant}
        variant={variant}
        title="Shortcut"
        action={
          <Button
            type="button"
            size="sm"
            variant="ghost"
            aria-pressed={applied}
            onClick={() => setApplied((value) => !value)}
          >
            {applied ? "Applied" : "Apply"}
          </Button>
        }
      >
        Press the command key twice to open the palette without leaving the
        current run.
      </Tip>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} - {applied ? "applied" : "not applied"}
      </p>
    </div>
  )
}
