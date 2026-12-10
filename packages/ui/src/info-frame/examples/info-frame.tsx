import * as React from "react"

import { InfoFrame } from "@kumi/ui/info-frame"

type Variant = "default" | "quiet"

const VARIANTS: Variant[] = ["default", "quiet"]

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

export default function InfoFrameDemo() {
  const [variantIndex, setVariantIndex] = React.useState(0)
  const [count, setCount] = React.useState(0)
  const loop = useLivingLoop(() =>
    setVariantIndex((index) => (index + 1) % VARIANTS.length),
  )
  const variant = VARIANTS[variantIndex]

  return (
    <div className="flex w-full min-w-0 flex-col gap-3" {...loop}>
      <InfoFrame
        variant={variant}
        onAction={() => setCount((value) => value + 1)}
        actionLabel="Got it"
      >
        Keyboard shortcuts now follow your layout. Press the shortcut key to open the palette
        from anywhere.
      </InfoFrame>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase"
      >
        {"Frame " + variant + " / Reads " + String(count).padStart(2, "0")}
      </p>
    </div>
  )
}
