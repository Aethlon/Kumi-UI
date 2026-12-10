import * as React from "react"

import { InstrumentFrame } from "@kumi/ui/instrument-frame"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2400) {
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

export default function InstrumentFrameExample() {
  const [tick, setTick] = React.useState(0)
  const loop = useLivingLoop(() => setTick((value) => value + 1))

  const cpu = 38 + (tick % 7)
  const mem = 61 + (tick % 5)
  const queue = 2 + (tick % 3)

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...loop}>
      <InstrumentFrame
        title="Run telemetry"
        meta="#A013F"
        statusLabel="Live"
        readouts={[
          { label: "CPU", value: `${cpu}%`, tone: "brand" },
          { label: "Memory", value: `${mem}%`, tone: "neutral" },
          { label: "Queue", value: `${queue}`, tone: "emerald" },
          { label: "Errors", value: "0", tone: "rose" },
        ]}
        footer={
          <>
            <span>Streaming from the run instrument</span>
            <span className="font-dotmatrix text-xs tracking-wider uppercase">
              Tick {tick}
            </span>
          </>
        }
      >
        <p className="text-sm font-normal text-foreground">
          Readouts advance on a calm interval while the instrument is live.
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          The frame chrome stays put; only the dotmatrix values tween.
        </p>
      </InstrumentFrame>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Live - tick {tick}
      </p>
    </div>
  )
}
