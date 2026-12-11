import * as React from "react"

import { NavItem } from "../../nav-item/nav-item"
import { NavDivider } from "@kumi/ui/nav-divider"

const aligns = ["start", "center", "end"] as const
type Align = (typeof aligns)[number]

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

export function NavDividerExample() {
  const [align, setAlign] = React.useState<Align>("center")
  const [current, setCurrent] = React.useState("home")
  const indexRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % aligns.length
    setAlign(aligns[indexRef.current] ?? "center")
  })

  return (
    <div {...loop} className="grid w-full max-w-xs gap-4">
      <nav aria-label="Demo" className="grid gap-1">
        <NavItem
          href="/"
          active={current === "home"}
          onClick={(event) => {
            event.preventDefault()
            setCurrent("home")
          }}
        >
          Home
        </NavItem>
        <NavDivider label="Workspace" labelAlign={align} className="my-1" />
        <NavItem
          href="/inbox"
          badge={3}
          active={current === "inbox"}
          onClick={(event) => {
            event.preventDefault()
            setCurrent("inbox")
          }}
        >
          Inbox
        </NavItem>
        <NavDivider label="OR" />
        <NavItem
          href="/settings"
          active={current === "settings"}
          onClick={(event) => {
            event.preventDefault()
            setCurrent("settings")
          }}
        >
          Settings
        </NavItem>
      </nav>
      <span className="font-dotmatrix text-xs font-normal text-muted-foreground">
        ALIGN / {align.toUpperCase()}
      </span>
      <div className="flex h-8 items-center gap-3 text-sm font-normal text-muted-foreground">
        <span>Inline</span>
        <NavDivider orientation="vertical" />
        <span>Vertical rule</span>
      </div>
    </div>
  )
}

export default NavDividerExample
