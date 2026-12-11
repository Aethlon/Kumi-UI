import * as React from "react"

import {
  SettingsIcon as Gear,
  HouseIcon as House,
  ActivityIcon as Pulse,
  UserIcon as User,
} from "@kumi/icons"

import { BottomNav } from "@kumi/ui/bottom-nav"

const ITEMS = [
  { id: "home", label: "Home", icon: <House weight="light" /> },
  { id: "runs", label: "Runs", icon: <Pulse weight="light" /> },
  { id: "profile", label: "Profile", icon: <User weight="light" /> },
  { id: "settings", label: "Settings", icon: <Gear weight="light" /> },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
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
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function BottomNavDemo() {
  const [value, setValue] = React.useState("runs")
  const indexRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ITEMS.length
    setValue(ITEMS[indexRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="flex flex-col items-start gap-3">
      <BottomNav
        items={ITEMS}
        value={value}
        onChange={(id) => {
          loop.handOver()
          indexRef.current = ITEMS.findIndex((entry) => entry.id === id)
          setValue(id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE / {value.toUpperCase()}
      </p>
    </div>
  )
}
