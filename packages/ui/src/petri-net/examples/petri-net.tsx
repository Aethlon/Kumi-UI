import * as React from "react"

import { PetriNet, type PetriPlace, type PetriTransition } from "@kumi/ui/petri-net"

const INITIAL_PLACES: PetriPlace[] = [
  { id: "requested", label: "Refresh requested", tokens: 2 },
  { id: "refreshing", label: "Refreshing token", tokens: 0 },
  { id: "stored", label: "Session stored", tokens: 1 },
  { id: "expired", label: "Session expired", tokens: 0 },
]

const TRANSITIONS: PetriTransition[] = [
  { id: "start", label: "Start refresh", inputs: ["requested"], outputs: ["refreshing"] },
  { id: "store", label: "Store session", inputs: ["refreshing"], outputs: ["stored"] },
  { id: "expire", label: "Expire session", inputs: ["stored"], outputs: ["expired"] },
  { id: "requeue", label: "Requeue refresh", inputs: ["expired"], outputs: ["requested"] },
]

const LOOP_MS = 2600

/* Living demo loop: moves one token around the net every 2.6s so places,
   enabled transitions and token dots update together. Hover/focus pauses it,
   firing a transition hands over, reduced motion never starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function PetriNetDemo() {
  const [places, setPlaces] = React.useState(INITIAL_PLACES)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setPlaces((prev) => {
      const from = prev.findIndex((place) => place.tokens > 0)
      if (from < 0) return INITIAL_PLACES
      const to = (from + 1) % prev.length
      return prev.map((place, index) =>
        index === from
          ? { ...place, tokens: place.tokens - 1 }
          : index === to
            ? { ...place, tokens: place.tokens + 1 }
            : place,
      )
    }),
  )

  return (
    <div className="w-full" {...pauseProps}>
      <PetriNet places={places} transitions={TRANSITIONS} onFire={handOver} />
    </div>
  )
}
