import * as React from "react"

import { MenuTrigger, type MenuTriggerItem } from "@kumi/ui/menu-trigger"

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

export default function MenuTriggerDemo() {
  const [last, setLast] = React.useState("none")
  const [paused, setPaused] = React.useState(false)
  const loop = useLivingLoop(() => setPaused((value) => !value))

  const items: MenuTriggerItem[] = [
    { id: "duplicate", label: "Duplicate", shortcut: "Ctrl D" },
    { id: "rename", label: "Rename" },
    { id: paused ? "resume" : "pause", label: paused ? "Resume" : "Pause" },
    { id: "archive", label: "Archive" },
    { id: "delete", label: "Delete", destructive: true },
  ]

  return (
    <div {...loop} className="flex flex-col gap-3">
      <MenuTrigger
        label="Document actions"
        menuLabel="Document"
        items={items}
        onSelect={(id) => {
          setLast(id)
          if (id === "pause") setPaused(true)
          if (id === "resume") setPaused(false)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()} / {paused ? "PAUSED" : "RUNNING"}
      </p>
    </div>
  )
}
