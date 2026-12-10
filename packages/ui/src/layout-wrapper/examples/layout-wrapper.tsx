import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutWrapper, type LayoutWrapperVariantProps } from "@kumi/ui/layout-wrapper"

type Width = NonNullable<LayoutWrapperVariantProps["width"]>
const WIDTHS: Width[] = ["contained", "narrow", "full"]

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

export default function LayoutWrapperExample() {
  const [width, setWidth] = React.useState<Width>("narrow")
  const loop = useLivingLoop(() =>
    setWidth((current) => WIDTHS[(WIDTHS.indexOf(current) + 1) % WIDTHS.length]),
  )

  return (
    <div {...loop} className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Wrapper width">
        {WIDTHS.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={width === value ? "default" : "secondary"}
            aria-pressed={width === value}
            onClick={() => setWidth(value)}
            className="min-h-11 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <div className="overflow-hidden rounded-lg border border-border/35 bg-muted/30 py-3">
        <LayoutWrapper width={width}>
          {/* Width is layout: the column snaps and the content crossfades in. */}
          <div
            key={width}
            data-slot="layout-wrapper-card"
            className="s02-pop-in rounded-lg border border-border/35 bg-card px-4 py-3 shadow-[var(--shadow-surface)]"
          >
            <p className="text-sm font-normal">Wizard step content</p>
            <p className="text-sm font-normal text-muted-foreground">
              The wrapper centers this column and owns the page gutters — children stay free of
              max-width utilities.
            </p>
          </div>
        </LayoutWrapper>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Width {width}
      </p>
    </div>
  )
}
