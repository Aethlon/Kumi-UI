import * as React from "react"

import { KbdRow } from "@kumi/ui/kbd-row"

const SHORTCUTS = [
  { id: "palette", name: "Open command palette", keys: ["⌘", "K"] },
  { id: "search", name: "Search everything", keys: ["Ctrl", "/"] },
  { id: "save", name: "Save draft", keys: ["Ctrl", "S"] },
  { id: "all", name: "Select all", keys: ["Ctrl", "A"] },
] as const

type Shortcut = (typeof SHORTCUTS)[number]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2400) {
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function KbdRowDemo() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => setIndex((value) => (value + 1) % SHORTCUTS.length))
  const shortcut: Shortcut = SHORTCUTS[index]

  return (
    <div className="flex w-full min-w-0 flex-col gap-3" {...loop}>
      <KbdRow
        key={shortcut.id}
        keys={[...shortcut.keys]}
        label={shortcut.name}
        labelPosition="end"
        className="s02-list-in w-full justify-between"
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Shortcut {shortcut.id}
      </p>
    </div>
  )
}
