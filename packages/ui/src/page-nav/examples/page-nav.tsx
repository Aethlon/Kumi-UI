import * as React from "react"

import { PageNav, type PageNavItem } from "@kumi/ui/page-nav"

const ITEMS: PageNavItem[] = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "runs", label: "Runs", href: "#runs", badge: "12" },
  { id: "agents", label: "Agents", href: "#agents" },
  { id: "settings", label: "Settings", href: "#settings", disabled: true },
]

const ENABLED_IDS = ITEMS.filter((item) => !item.disabled).map((item) => item.id)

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

export default function PageNavDemo() {
  const [current, setCurrent] = React.useState("overview")
  const loop = useLivingLoop(() => {
    setCurrent((value) => {
      const index = ENABLED_IDS.indexOf(value)
      return ENABLED_IDS[(index + 1) % ENABLED_IDS.length]
    })
  })

  return (
    <div {...loop.loopProps} className="flex max-w-full flex-col gap-3">
      <PageNav items={ITEMS} activeId={current} onNavigate={(item) => setCurrent(item.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        CURRENT / {current.toUpperCase()}
      </p>
    </div>
  )
}
