import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FocusScope } from "@kumi/ui/focus-scope"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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

export default function FocusScopeExample() {
  const [enabled, setEnabled] = React.useState(true)
  const [action, setAction] = React.useState("idle")
  const loop = useLivingLoop(() => setEnabled((value) => !value))

  return (
    <div {...loop} className="flex w-full max-w-xl flex-col gap-3">
      <FocusScope
        enabled={enabled}
        autoFocus={false}
        restoreFocus={false}
        variant="contained"
        onEscape={() => {
          setEnabled(false)
          setAction("escaped")
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-normal text-foreground">Trapped panel</p>
          <span className="font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase">
            {enabled ? "Trap on" : "Focus free"}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          <Button
            size="sm"
            className="min-h-11 sm:min-h-7"
            onClick={() => setAction("first action")}
          >
            First action
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="min-h-11 sm:min-h-7"
            onClick={() => setAction("second action")}
          >
            Second action
          </Button>
          <Button
            size="sm"
            variant="ghost"
            aria-pressed={enabled}
            className="min-h-11 sm:min-h-7"
            onClick={() => setEnabled((value) => !value)}
          >
            {enabled ? "Release trap" : "Trap focus"}
          </Button>
        </div>
        <p className="mt-2 text-sm font-normal text-muted-foreground">
          Tab wraps inside this panel while the trap is engaged; Esc releases it.
        </p>
      </FocusScope>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {enabled ? "Trap on" : "Focus free"} · {action}
      </p>
    </div>
  )
}
