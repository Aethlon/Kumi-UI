import * as React from "react"

import { HeaderNav, type HeaderNavItem } from "@kumi/ui/header-nav"

const items: HeaderNavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "components", label: "Components", href: "/components", badge: 12 },
  { id: "agents", label: "Agents", href: "/agents" },
]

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

export default function HeaderNavDemo() {
  const [current, setCurrent] = React.useState("docs")
  const indexRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % items.length
    setCurrent(items[indexRef.current]?.id ?? "home")
  })

  return (
    <div {...loop} className="grid gap-3">
      <HeaderNav
        items={items}
        activeId={current}
        collapse={false}
        onNavigate={(item, event) => {
          event.preventDefault()
          setCurrent(item.id)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        ACTIVE / {current.toUpperCase()}
      </p>
    </div>
  )
}
