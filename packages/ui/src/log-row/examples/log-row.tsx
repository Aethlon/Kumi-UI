import * as React from "react"

import { LogRow } from "@kumi/ui/log-row"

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

export default function LogRowExample() {
  const [highlight, setHighlight] = React.useState(true)
  const loop = useLivingLoop(() => setHighlight((value) => !value))

  return (
    <div {...loop} className="flex w-full max-w-xl flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card p-2">
        <LogRow time="08:42:01" level="info" message="cache warmup finished in 84ms" highlight={highlight ? "warmup" : undefined} />
        <LogRow time="08:42:03" level="warn" message="retrying request to api after timeout" highlight={highlight ? "retry" : undefined} />
        <LogRow time="08:42:04" level="error" message="retry budget exhausted for worker-3" highlight={highlight ? "retry" : undefined} wrap />
        <LogRow time="08:42:06" level="success" message="deployed build 1.4.2 to production" />
        <LogRow time="08:42:07" level="debug" message="heartbeat ack in 3ms" />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Highlight {highlight ? "on" : "off"}
      </p>
    </div>
  )
}
