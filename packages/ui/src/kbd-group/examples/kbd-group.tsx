import * as React from "react"

import { KbdGroup } from "@kumi/ui/kbd-group"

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

export default function KbdGroupDemo() {
  const [separators, setSeparators] = React.useState(true)
  const loop = useLivingLoop(() => setSeparators((value) => !value))

  return (
    <div className="flex w-full min-w-0 flex-col gap-3" {...loop}>
      <KbdGroup
        title="Keyboard shortcuts"
        meta="3 shortcuts"
        separator={separators ? "+" : null}
        items={[
          { label: "Open command palette", keys: ["⌘", "K"] },
          { label: "Search everything", keys: ["Ctrl", "/"] },
          { label: "Save draft", keys: ["Ctrl", "S"] },
        ]}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {separators ? "Separators on" : "Separators off"}
      </p>
    </div>
  )
}
