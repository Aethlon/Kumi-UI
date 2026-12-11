import * as React from "react"
import {
  ChartLineIcon as ChartLine,
  SettingsIcon as Gear,
  HouseIcon as House,
  ActivityIcon as Pulse,
} from "@kumi/icons"

import { NavigationRail } from "@kumi/ui/navigation-rail"

const RAIL_ITEMS = [
  { id: "home", label: "Home", icon: <House weight="light" /> },
  { id: "runs", label: "Runs", icon: <Pulse weight="light" /> },
  { id: "charts", label: "Charts", icon: <ChartLine weight="light" /> },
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

export default function NavigationRailDemo() {
  const [value, setValue] = React.useState("runs")
  const loop = useLivingLoop(() => {
    setValue((current) => {
      const index = RAIL_ITEMS.findIndex((item) => item.id === current)
      return RAIL_ITEMS[(index + 1) % RAIL_ITEMS.length].id
    })
  })

  return (
    <div {...loop.loopProps} className="flex flex-wrap gap-6">
      <NavigationRail items={RAIL_ITEMS} value={value} onChange={setValue} />
      <NavigationRail
        showLabels
        defaultValue="settings"
        items={[
          { id: "settings", label: "Settings", icon: <Gear weight="light" /> },
          { id: "runs", label: "Runs", icon: <Pulse weight="light" /> },
        ]}
      />
      <p aria-live="polite" className="sr-only">
        Current section: {RAIL_ITEMS.find((item) => item.id === value)?.label}
      </p>
    </div>
  )
}
