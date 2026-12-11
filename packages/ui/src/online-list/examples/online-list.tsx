import * as React from "react"

import { OnlineList, type OnlinePerson } from "@kumi/ui/online-list"

/* Living preview: one person's presence flips on a calm 2.6s beat, pause on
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

const INITIAL: OnlinePerson[] = [
  { name: "Miko Tanaka", tone: "sky", online: true, detail: "In #design-crit" },
  { name: "Keropunk", tone: "emerald", online: true, detail: "Reviewing a pull request" },
  { name: "Yuki Oni", tone: "rose", online: false, detail: "Last seen 1h ago" },
  { name: "Ada Lovelace", tone: "amber", online: false, detail: "Last seen yesterday" },
]

export default function OnlineListExample() {
  const [people, setPeople] = React.useState(INITIAL)
  const [showOffline, setShowOffline] = React.useState(false)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const index = stepRef.current % INITIAL.length
    stepRef.current += 1
    const name = INITIAL[index]?.name
    if (!name) return
    setPeople((current) =>
      current.map((person) => (person.name === name ? { ...person, online: !person.online } : person)),
    )
  })

  return (
    <div {...loop} className="flex w-full max-w-sm flex-col gap-4">
      <OnlineList people={people} showOffline={showOffline} onShowOfflineChange={setShowOffline} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {showOffline ? "Showing everyone" : "Online only"}
      </p>
    </div>
  )
}
