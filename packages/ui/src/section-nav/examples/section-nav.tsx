import * as React from "react"

import { SectionNav, type SectionNavSection } from "@kumi/ui/section-nav"

const SECTIONS: SectionNavSection[] = [
  { id: "getting-started", label: "Getting started", description: "Install and first run" },
  { id: "configuration", label: "Configuration", description: "Tokens and themes" },
  { id: "api", label: "API reference", description: "Props and variants" },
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

export default function SectionNavDemo() {
  const [current, setCurrent] = React.useState("getting-started")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % SECTIONS.length
    setCurrent(SECTIONS[stageRef.current].id)
  })

  return (
    <div {...loop} className="flex w-full max-w-sm flex-col gap-3">
      <SectionNav
        title="Guide"
        sections={SECTIONS}
        activeId={current}
        onSelect={(section) => {
          stageRef.current = Math.max(0, SECTIONS.findIndex((entry) => entry.id === section.id))
          setCurrent(section.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SECTION / {current.toUpperCase()}
      </p>
    </div>
  )
}
