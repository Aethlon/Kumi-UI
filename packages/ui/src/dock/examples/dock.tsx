import * as React from "react"
import {
  BellIcon as Bell,
  SettingsIcon as Gear,
  HouseIcon as House,
  SearchIcon as MagnifyingGlass,
} from "@kumi/icons"

import { Dock } from "@kumi/ui/dock"

const ITEMS = [
  { id: "home", label: "Home", icon: <House size={20} weight="light" /> },
  { id: "search", label: "Search runs", icon: <MagnifyingGlass size={20} weight="light" /> },
  { id: "alerts", label: "Alerts", icon: <Bell size={20} weight="light" /> },
  { id: "settings", label: "Settings", icon: <Gear size={20} weight="light" /> },
]

/* Living preview: a calm autoplay that cycles the selected dock item. It pauses
   on hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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

export default function DockDemo() {
  const [selectedId, setSelectedId] = React.useState<string | null>("home")
  const loop = useLivingLoop(() => {
    setSelectedId((current) => {
      const index = ITEMS.findIndex((item) => item.id === current)
      return ITEMS[(index + 1) % ITEMS.length]!.id
    })
  })
  const active = ITEMS.find((item) => item.id === selectedId)?.label ?? "Home"

  return (
    <div {...loop} className="grid w-full gap-3">
      <Dock items={ITEMS} selectedId={selectedId} onSelect={setSelectedId} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE / {active.toUpperCase()}
      </p>
    </div>
  )
}
