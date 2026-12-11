import * as React from "react"

import { ParticipantList, type Participant } from "@kumi/ui/participant-list"

/* Living preview: the visible row count cycles on a calm 2.6s beat, pause on
   hover/focus, hand over permanently on first interaction, static under
   prefers-reduced-motion. */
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

const PEOPLE: Participant[] = [
  { name: "Miko Tanaka", tone: "sky", role: "owner", detail: "Design lead" },
  { name: "Keropunk", tone: "emerald", role: "admin", detail: "Engineering" },
  { name: "Yuki Oni", tone: "rose", role: "member", detail: "Product" },
  { name: "Ada Lovelace", tone: "amber", role: "guest", detail: "Invited reviewer" },
]

const COUNTS = [3, 4, 2]

export default function ParticipantListExample() {
  const [index, setIndex] = React.useState(0)
  const max = COUNTS[index % COUNTS.length] ?? 3
  const loop = useLivingLoop(() => setIndex((value) => value + 1))

  return (
    <div {...loop} className="flex w-full max-w-sm flex-col gap-4">
      <ParticipantList participants={PEOPLE} title="Participants" max={max} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Showing {Math.min(max, PEOPLE.length)} of {PEOPLE.length}
      </p>
    </div>
  )
}
