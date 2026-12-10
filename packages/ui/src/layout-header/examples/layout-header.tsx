import * as React from "react"

import { LayoutBody } from "@kumi/ui/layout-body"
import { LayoutFrame } from "@kumi/ui/layout-frame"
import { LayoutHeader } from "@kumi/ui/layout-header"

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

export default function LayoutHeaderExample() {
  const [step, setStep] = React.useState(0)
  const loop = useLivingLoop(() => setStep((value) => value + 1))
  const showMeta = step % 2 === 0
  const sticky = Math.floor(step / 2) % 2 === 1

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...loop}>
      <div className="h-56 overflow-hidden rounded-lg border border-border/35">
        <LayoutFrame fillHeight>
          <LayoutHeader
            sticky={sticky}
            title="Workspace"
            description="Page banner inside a layout frame"
            meta={showMeta ? "#WS-01 | 08:42" : undefined}
          />
          <LayoutBody density="comfortable">
            <p className="text-sm font-normal">
              Body copy below the banner. The header is the page banner landmark, not a strip
              inside a bordered instrument.
            </p>
            <p className="text-sm font-normal text-muted-foreground">
              The meta chip mounts and unmounts on a calm loop; sticky pins the banner with an
              opaque fill.
            </p>
          </LayoutBody>
        </LayoutFrame>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Meta {showMeta ? "visible" : "hidden"} | sticky {sticky ? "on" : "off"}
      </p>
    </div>
  )
}
