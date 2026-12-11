import * as React from "react"

import { QuickNav, type QuickNavItem } from "@kumi/ui/quick-nav"

const ITEMS: QuickNavItem[] = [
  { id: "today", label: "Today", href: "#today", shortcut: "1" },
  { id: "inbox", label: "Inbox", href: "#inbox", shortcut: "2" },
  { id: "reports", label: "Reports", href: "#reports", shortcut: "3" },
]

/* Living preview: calm 2.6s autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, static under
   prefers-reduced-motion, timers cleaned up on unmount. */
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
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function QuickNavDemo() {
  const [current, setCurrent] = React.useState("today")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % ITEMS.length
    setCurrent(ITEMS[stageRef.current].id)
  })

  return (
    <div {...loop} className="flex max-w-full flex-col gap-3">
      <QuickNav
        items={ITEMS}
        activeId={current}
        onNavigate={(item) => {
          stageRef.current = Math.max(0, ITEMS.findIndex((entry) => entry.id === item.id))
          setCurrent(item.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SHORTCUT / {current.toUpperCase()}
      </p>
    </div>
  )
}
