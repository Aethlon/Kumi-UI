import * as React from "react"

import { ViewSwitcher, type ViewMode } from "@kumi/ui/view-switcher"

const ROWS = ["Alpha run", "Beta build", "Gamma check", "Delta pass"]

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
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
    onKeyDownCapture: () => setHandedOver(true),
  }
}

export default function ViewSwitcherExample() {
  const [view, setView] = React.useState<ViewMode>("list")
  const viewRef = React.useRef<ViewMode>("list")
  const loop = useLivingLoop(() => {
    viewRef.current = viewRef.current === "list" ? "grid" : "list"
    setView(viewRef.current)
  })

  return (
    <div {...loop} className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ViewSwitcher
          value={view}
          onValueChange={(next) => {
            viewRef.current = next
            setView(next)
          }}
        />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          VIEW · {view.toUpperCase()}
        </span>
      </div>
      {view === "list" ? (
        <ul key="list" className="s02-list-in grid min-w-0 gap-1">
          {ROWS.map((row) => (
            <li
              key={row}
              className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground"
            >
              {row}
            </li>
          ))}
        </ul>
      ) : (
        <ul key="grid" className="s02-list-in grid grid-cols-2 gap-2">
          {ROWS.map((row) => (
            <li
              key={row}
              className="rounded-lg border border-border/35 bg-card px-3 py-4 text-sm font-normal text-foreground"
            >
              {row}
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <ViewSwitcher iconOnly size="sm" label="Icon view" />
        <ViewSwitcher disabled label="Disabled view" />
      </div>
    </div>
  )
}
