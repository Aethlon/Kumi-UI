import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Navbar } from "@kumi/ui/navbar"

const LINKS = [
  { label: "Runs", href: "#runs" },
  { label: "Relays", href: "#relays" },
  { label: "Settings", href: "#settings" },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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

export default function NavbarDemo() {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setActiveIndex((value) => (value + 1) % LINKS.length)
  })

  return (
    <div
      {...loop.loopProps}
      className="w-full overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]"
    >
      <Navbar
        brand={
          <span className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-foreground font-dotmatrix text-xs text-background">
              A
            </span>
            <span className="text-sm font-normal">Kumi</span>
          </span>
        }
        links={LINKS.map((link, index) => ({ ...link, active: index === activeIndex }))}
        actions={<Button size="sm">Deploy</Button>}
      />
      <p aria-live="polite" className="sr-only">
        Current page: {LINKS[activeIndex]?.label}
      </p>
    </div>
  )
}
