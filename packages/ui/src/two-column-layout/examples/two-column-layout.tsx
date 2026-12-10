import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { TwoColumnLayout } from "@kumi/ui/two-column-layout"

type Ratio = "equal" | "lead" | "trail"

const RATIOS: { value: Ratio; label: string }[] = [
  { value: "lead", label: "Lead wide" },
  { value: "equal", label: "Equal" },
  { value: "trail", label: "Trail wide" },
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

export default function TwoColumnLayoutDemo() {
  const [ratio, setRatio] = React.useState<Ratio>("lead")
  const [acknowledged, setAcknowledged] = React.useState(false)
  const loop = useLivingLoop(() => {
    setRatio((current) => {
      const index = RATIOS.findIndex((option) => option.value === current)
      return RATIOS[(index + 1) % RATIOS.length].value
    })
    setAcknowledged(false)
  })

  const label = RATIOS.find((option) => option.value === ratio)?.label ?? ratio

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <span
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Ratio / {label}
      </span>
      <TwoColumnLayout
        variant={ratio}
        surface="well"
        lead={
          <div className="flex flex-col gap-2">
            <Badge variant="outline" className="w-fit font-dotmatrix uppercase">
              Article
            </Badge>
            <p className="text-sm font-normal text-foreground">
              The lead column carries the primary reading flow.
            </p>
            <p className="text-sm font-normal text-muted-foreground">
              At 390px the columns stack with the lead first, so the story
              never starts below the fold of side notes.
            </p>
          </div>
        }
        trail={
          <div className="flex flex-col gap-2">
            <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
              Side notes
            </span>
            <p className="text-sm font-normal text-muted-foreground">
              Secondary context lives in the well.
            </p>
            <Button
              type="button"
              size="sm"
              variant={acknowledged ? "default" : "outline"}
              aria-pressed={acknowledged}
              onClick={() => setAcknowledged((value) => !value)}
              className="max-sm:min-h-11"
            >
              {acknowledged ? "Acknowledged" : "Acknowledge"}
            </Button>
          </div>
        }
      />
    </div>
  )
}
