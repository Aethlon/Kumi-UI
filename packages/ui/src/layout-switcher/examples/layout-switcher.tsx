import { useRef, useState } from "react"
import * as React from "react"

import { LayoutSwitcher, type LayoutMode } from "@kumi/ui/layout-switcher"

function Pane({ label }: { label: string }) {
  return (
    <div className="flex min-h-16 items-center justify-center rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground">
      {label}
    </div>
  )
}

const ORDER: LayoutMode[] = ["single", "split", "stacked"]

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

export default function LayoutSwitcherExample() {
  const [layout, setLayout] = useState<LayoutMode>("single")
  const indexRef = useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ORDER.length
    setLayout(ORDER[indexRef.current] ?? "single")
  })

  return (
    <div {...loop} className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <LayoutSwitcher value={layout} onValueChange={setLayout} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          LAYOUT / {layout.toUpperCase()}
        </span>
      </div>
      <div key={layout} className="s02-pop-in motion-reduce:animate-none">
        {layout === "single" ? (
          <Pane label="Single pane" />
        ) : layout === "split" ? (
          <div className="grid grid-cols-2 gap-2">
            <Pane label="Primary" />
            <Pane label="Detail" />
          </div>
        ) : (
          <div className="grid gap-2">
            <Pane label="Stacked top" />
            <Pane label="Stacked bottom" />
          </div>
        )}
      </div>
      <LayoutSwitcher iconOnly size="sm" label="Icon layout" />
    </div>
  )
}
