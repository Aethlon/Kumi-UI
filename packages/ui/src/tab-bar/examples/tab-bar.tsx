import * as React from "react"
import {
  BellIcon as Bell,
  CompassIcon as Compass,
  HouseIcon as House,
  UserIcon as User,
} from "@kumi/icons"

import { TabBar } from "@kumi/ui/tab-bar"

const ITEMS = [
  { id: "home", label: "Home", icon: <House weight="light" /> },
  { id: "explore", label: "Explore", icon: <Compass weight="light" /> },
  { id: "alerts", label: "Alerts", badge: 3, icon: <Bell weight="light" /> },
  { id: "profile", label: "Profile", icon: <User weight="light" /> },
] as const

/* Living preview: a calm autoplay moving the active tab. It pauses on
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

export default function TabBarExample() {
  const [value, setValue] = React.useState("home")
  const valueRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    valueRef.current = (valueRef.current + 1) % ITEMS.length
    setValue(ITEMS[valueRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm flex-col items-stretch gap-4">
      <TabBar
        value={value}
        onValueChange={(next) => {
          setValue(next)
          valueRef.current = ITEMS.findIndex((entry) => entry.id === next)
        }}
        items={[...ITEMS]}
      />
      <p
        key={value}
        className="s02-reveal text-center font-dotmatrix text-xs text-muted-foreground tabular-nums"
        style={{ animationDuration: "200ms" }}
      >
        ACTIVE / {value.toUpperCase()}
      </p>
    </div>
  )
}

export { TabBarExample }
