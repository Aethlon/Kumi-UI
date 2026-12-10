import * as React from "react"

import { FrameBody } from "@kumi/ui/frame-body"
import { FrameHeader } from "@kumi/ui/frame-header"
import { CheckCircle, CircleNotch } from "@phosphor-icons/react"

const ROWS = [
  { id: "#A013F", label: "Nightly eval passed", done: true },
  { id: "#A0140", label: "Retrieval probe running", done: false },
  { id: "#A0141", label: "Judge rubric synced", done: true },
  { id: "#A0142", label: "Trace export queued", done: false },
  { id: "#A0143", label: "Cost report generated", done: true },
  { id: "#A0144", label: "Context compaction scheduled", done: false },
]

const DENSITIES = ["comfortable", "compact", "flush"] as const
type Density = (typeof DENSITIES)[number]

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

export default function FrameBodyExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % DENSITIES.length))
  const density: Density = DENSITIES[stage]

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex h-56 flex-col overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
        <FrameHeader title="Run log" meta="6 events" />
        <FrameBody scroll density={density}>
          <div key={density} className="s02-list-in grid gap-2">
            {ROWS.map((row) => (
              <div
                key={row.id}
                className="flex items-center gap-2.5 rounded-lg border border-border/35 bg-background px-3 py-2"
              >
                {row.done ? (
                  <CheckCircle
                    size={16}
                    weight="light"
                    className="shrink-0 text-rx-emerald"
                    aria-hidden
                  />
                ) : (
                  <CircleNotch
                    size={16}
                    weight="light"
                    className="shrink-0 text-muted-foreground"
                    aria-hidden
                  />
                )}
                <span className="min-w-0 flex-1 truncate text-sm font-normal">{row.label}</span>
                <span className="font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase">
                  {row.id}
                </span>
              </div>
            ))}
          </div>
        </FrameBody>
      </div>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Density {density} · scroll on
      </p>
    </div>
  )
}
