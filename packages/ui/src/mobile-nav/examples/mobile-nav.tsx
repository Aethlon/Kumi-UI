import * as React from "react"
import {
  BellIcon as Bell,
  SettingsIcon as Gear,
  HouseIcon as House,
  ActivityIcon as Pulse,
} from "@kumi/icons"

import { MobileNav, type MobileNavItem } from "@kumi/ui/mobile-nav"

const items: MobileNavItem[] = [
  { id: "home", label: "Home", href: "/", icon: <House weight="light" /> },
  { id: "runs", label: "Runs", href: "/runs", icon: <Pulse weight="light" /> },
  {
    id: "inbox",
    label: "Inbox",
    href: "/inbox",
    icon: <Bell weight="light" />,
    badge: 3,
  },
  { id: "settings", label: "Settings", href: "/settings", icon: <Gear weight="light" /> },
]
const ORDER = ["home", "runs", "inbox", "settings"] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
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

export function MobileNavExample() {
  const [current, setCurrent] = React.useState("runs")
  const indexRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ORDER.length
    setCurrent(ORDER[indexRef.current] ?? "runs")
  })

  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <MobileNav
        items={items}
        variant="floating"
        fixed={false}
        collapse={false}
        activeId={current}
        onNavigate={(item, event) => {
          event.preventDefault()
          setCurrent(item.id)
        }}
      />
      <p className="font-dotmatrix text-xs font-normal text-muted-foreground" aria-live="polite">
        ACTIVE / {current.toUpperCase()}
      </p>
    </div>
  )
}

export default MobileNavExample
