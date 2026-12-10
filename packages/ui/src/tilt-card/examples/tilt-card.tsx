import * as React from "react"

import { TiltCard } from "@kumi/ui/tilt-card"

const RELAYS = [
  {
    tag: "RELAY-07 · LIVE",
    name: "North gate relay",
    metric: "99.98%",
    copy: "Uptime over the last 24 hours, with zero failed handoffs across the grid.",
    meta: "61 RUNS · 0 FAILED · P95 240MS",
  },
  {
    tag: "RELAY-12 · LIVE",
    name: "Harbor mesh",
    metric: "99.91%",
    copy: "Coastal handoffs stay inside budget while the tide station streams.",
    meta: "48 RUNS · 0 FAILED · P95 265MS",
  },
  {
    tag: "RELAY-03 · LIVE",
    name: "Ridge uplink",
    metric: "99.99%",
    copy: "The ridge path re-routes around weather without dropping a packet.",
    meta: "72 RUNS · 0 FAILED · P95 210MS",
  },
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

export default function TiltCardDemo() {
  const [index, setIndex] = React.useState(0)
  const relay = RELAYS[index] ?? RELAYS[0]
  const loop = useLivingLoop(() =>
    setIndex((current) => (current + 1) % RELAYS.length),
  )

  return (
    <div {...loop} className="flex flex-col items-center gap-4">
      <TiltCard maxTilt={6} className="w-full max-w-sm rounded-2xl">
        <div
          key={relay.tag}
          className="s02-pop-in flex flex-col gap-3 rounded-2xl bg-background p-5 text-left shadow-[var(--shadow-modal)]"
        >
          <p className="flex items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-rx-emerald" />
            {relay.tag}
          </p>
          <p className="text-xl font-semibold tracking-tight text-foreground">
            {relay.name}
          </p>
          <p className="font-dotmatrix text-3xl text-foreground">{relay.metric}</p>
          <p className="text-sm font-normal text-muted-foreground">{relay.copy}</p>
          <p className="font-dotmatrix text-xs text-muted-foreground">{relay.meta}</p>
        </div>
      </TiltCard>
      <p className="text-sm font-normal text-muted-foreground">
        Move the pointer over the card — it tilts toward you and settles back
        on leave.
      </p>
    </div>
  )
}
