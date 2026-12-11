import * as React from "react"

import { SubNav, SubNavItem } from "@kumi/ui/sub-nav"

const TABS = [
  { id: "overview", label: "Overview", body: "Aggregate state for this project." },
  { id: "activity", label: "Activity", body: "Recent project events, newest first." },
  { id: "members", label: "Members", body: "Workspace members and their roles." },
  { id: "settings", label: "Settings", body: "Project defaults and integrations." },
] as const

/* Living preview: a calm autoplay moving the active section. It pauses on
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

export function SubNavExample() {
  const [active, setActive] = React.useState<string>("overview")
  const activeRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    activeRef.current = (activeRef.current + 1) % TABS.length
    setActive(TABS[activeRef.current].id)
  })
  const current = TABS.find((tab) => tab.id === active) ?? TABS[0]

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <SubNav aria-label="Project">
        {TABS.map((tab) => (
          <SubNavItem
            key={tab.id}
            href={`#${tab.id}`}
            active={tab.id === active}
            onClick={(event) => {
              event.preventDefault()
              setActive(tab.id)
              activeRef.current = TABS.findIndex((entry) => entry.id === tab.id)
            }}
          >
            {tab.label}
          </SubNavItem>
        ))}
      </SubNav>
      <div key={current.id} className="s02-reveal px-1 pt-4" style={{ animationDuration: "200ms" }}>
        <p className="text-sm font-normal text-muted-foreground">{current.body}</p>
        <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
          SECTION / {current.label.toUpperCase()}
        </p>
      </div>
    </div>
  )
}

export default SubNavExample
