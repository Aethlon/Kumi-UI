import * as React from "react"

import { SecondaryNav, SecondaryNavItem } from "@kumi/ui/secondary-nav"

const SECTIONS = [
  { id: "overview", label: "Overview", meta: "NODES / 12" },
  { id: "runs", label: "Runs", meta: "RUNS / 48" },
  { id: "deployments", label: "Deployments", meta: "BUILDS / 214" },
  { id: "settings", label: "Settings", meta: "POLICY / STD" },
] as const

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

export function SecondaryNavExample() {
  const [active, setActive] = React.useState<string>("overview")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % SECTIONS.length
    setActive(SECTIONS[stageRef.current].id)
  })
  const current = SECTIONS.find((section) => section.id === active) ?? SECTIONS[0]

  return (
    <div {...loop} className="w-full min-w-0">
      <SecondaryNav
        aria-label="Section"
        end={
          <span className="hidden font-dotmatrix text-xs text-muted-foreground sm:inline">
            {current.meta}
          </span>
        }
      >
        {SECTIONS.map((section) => (
          <SecondaryNavItem
            key={section.id}
            href={`#${section.id}`}
            active={section.id === active}
            onClick={(event) => {
              event.preventDefault()
              stageRef.current = SECTIONS.findIndex((entry) => entry.id === section.id)
              setActive(section.id)
            }}
          >
            {section.label}
          </SecondaryNavItem>
        ))}
      </SecondaryNav>
      <div key={current.id} className="s02-list-in px-1 pt-4">
        <p className="text-sm font-normal text-muted-foreground">
          {current.label} section for this workspace.
        </p>
        <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
          SECTION / {current.label.toUpperCase()}
        </p>
      </div>
    </div>
  )
}

export default SecondaryNavExample
