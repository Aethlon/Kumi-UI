import * as React from "react"
import {
  BellIcon as Bell,
  SettingsIcon as Gear,
  HouseIcon as House,
  SearchIcon as MagnifyingGlass,
} from "@kumi/icons"

import { BottomBar, BottomBarItem } from "@kumi/ui/bottom-bar"

const ITEMS = [
  { id: "home", label: "Home", icon: <House size={20} weight="light" aria-hidden /> },
  {
    id: "search",
    label: "Search",
    icon: <MagnifyingGlass size={20} weight="light" aria-hidden />,
  },
  { id: "alerts", label: "Alerts", icon: <Bell size={20} weight="light" aria-hidden /> },
  { id: "settings", label: "Settings", icon: <Gear size={20} weight="light" aria-hidden /> },
] as const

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

export function BottomBarExample() {
  const [active, setActive] = React.useState<string>("home")
  const activeRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    activeRef.current = (activeRef.current + 1) % ITEMS.length
    setActive(ITEMS[activeRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <div className="flex h-40 items-end justify-center pb-4">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          ACTIVE / {active.toUpperCase()}
        </p>
      </div>
      <BottomBar position="static" className="rounded-none">
        {ITEMS.map((item) => (
          <BottomBarItem
            key={item.id}
            href={`#${item.id}`}
            active={item.id === active}
            onClick={(event) => {
              event.preventDefault()
              loop.handOver()
              activeRef.current = ITEMS.findIndex((entry) => entry.id === item.id)
              setActive(item.id)
            }}
          >
            {item.icon}
            {item.label}
          </BottomBarItem>
        ))}
      </BottomBar>
    </div>
  )
}

export default BottomBarExample
