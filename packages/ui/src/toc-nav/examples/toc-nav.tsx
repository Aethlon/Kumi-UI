import * as React from "react"

import { TocNav, type TocNavItem } from "@kumi/ui/toc-nav"

const ITEMS: TocNavItem[] = [
  { id: "install", label: "Install", level: 1 },
  { id: "usage", label: "Usage", level: 1 },
  { id: "variants", label: "Variants", level: 2 },
  { id: "accessibility", label: "Accessibility", level: 2 },
]

/* Living preview: a calm autoplay moving the active heading (the brand
   indicator tweens between rows). It pauses on hover/focus, hands over
   permanently on the first user interaction, and stays static under
   prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function TocNavDemo() {
  const [current, setCurrent] = React.useState("install")
  const currentRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    currentRef.current = (currentRef.current + 1) % ITEMS.length
    setCurrent(ITEMS[currentRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xs flex-col gap-3">
      <TocNav
        items={ITEMS}
        activeId={current}
        onSelect={(item) => {
          setCurrent(item.id)
          currentRef.current = ITEMS.findIndex((entry) => entry.id === item.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        HEADING / #{current}
      </p>
    </div>
  )
}
