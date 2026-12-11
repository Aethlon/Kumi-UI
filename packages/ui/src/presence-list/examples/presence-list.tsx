import * as React from "react"

import { PresenceList, type PresencePerson, type PresenceStatus } from "@kumi/ui/presence-list"

/* Living preview: one person's status advances on a calm 2.6s beat so the dot
   and summary tween are seen on their own, pause on hover/focus, hand over
   permanently on first interaction, static under prefers-reduced-motion. */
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

const PEOPLE: PresencePerson[] = [
  { name: "Miko Tanaka", tone: "sky", status: "online", activity: "In #design-crit" },
  { name: "Keropunk", tone: "emerald", status: "away", activity: "Away - back at 14:00" },
  { name: "Yuki Oni", tone: "rose", status: "busy", activity: "Do not disturb" },
  { name: "Ada Lovelace", tone: "amber", status: "offline", activity: "Last seen yesterday" },
]

const NEXT: Record<PresenceStatus, PresenceStatus> = {
  online: "away",
  away: "busy",
  busy: "offline",
  offline: "online",
}

export default function PresenceListExample() {
  const [people, setPeople] = React.useState(PEOPLE)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const index = stepRef.current % PEOPLE.length
    stepRef.current += 1
    const name = PEOPLE[index]?.name
    if (!name) return
    setPeople((current) =>
      current.map((person) =>
        person.name === name ? { ...person, status: NEXT[person.status] } : person,
      ),
    )
  })

  return (
    <div {...loop} className="flex w-full max-w-sm flex-col gap-4">
      <PresenceList people={people} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Statuses update on a calm loop — interact to take over
      </p>
    </div>
  )
}
