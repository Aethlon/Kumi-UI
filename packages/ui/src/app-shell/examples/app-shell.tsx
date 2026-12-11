import * as React from "react"

import { AppShell } from "@kumi/ui/app-shell"
import { NavigationRail } from "@kumi/ui/navigation-rail"
import { SettingsIcon as Gear, HouseIcon as House, ActivityIcon as Pulse } from "@kumi/icons"

const SECTIONS = [
  { id: "home", label: "Home", icon: <House weight="light" /> },
  { id: "runs", label: "Runs", icon: <Pulse weight="light" /> },
  { id: "settings", label: "Settings", icon: <Gear weight="light" /> },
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

export default function AppShellDemo() {
  const [section, setSection] = React.useState("home")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % SECTIONS.length
    setSection(SECTIONS[indexRef.current].id)
  })
  const current = SECTIONS.find((entry) => entry.id === section) ?? SECTIONS[0]

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <div className="h-64 overflow-hidden rounded-2xl shadow-[var(--shadow-card)]">
        <AppShell
          className="min-h-0"
          sidebar={
            <NavigationRail
              items={SECTIONS}
              value={section}
              onChange={(id) => {
                loop.handOver()
                indexRef.current = SECTIONS.findIndex((entry) => entry.id === id)
                setSection(id)
              }}
            />
          }
          header={
            <div className="flex items-center px-4 py-3">
              <p className="text-sm font-normal">{current.label}</p>
              <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
                SECTION / {section.toUpperCase()}
              </span>
            </div>
          }
        >
          <div className="p-4">
            <p
              key={section}
              className="text-sm font-normal text-muted-foreground s02-pop-in"
            >
              Content area · {current.label}
            </p>
          </div>
        </AppShell>
      </div>
    </div>
  )
}
