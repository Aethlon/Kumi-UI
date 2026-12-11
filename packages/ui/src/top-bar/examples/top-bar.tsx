import * as React from "react"
import { BellIcon as Bell } from "@kumi/icons"

import { TopBar } from "@kumi/ui/top-bar"

const LINKS = ["Overview", "Runs", "Deployments", "Settings"] as const

/* Living preview: a calm autoplay moving the active route (the bar surface
   and link highlight tween). It pauses on hover/focus, hands over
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

export function TopBarExample() {
  const [active, setActive] = React.useState<string>("Overview")
  const [alerts, setAlerts] = React.useState(2)
  const activeRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    activeRef.current = (activeRef.current + 1) % LINKS.length
    setActive(LINKS[activeRef.current])
  })

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <TopBar
        start={
          <>
            <span className="shrink-0 text-sm font-normal">Kumi Console</span>
            <nav aria-label="Primary" className="hidden min-w-0 items-center gap-1 sm:flex">
              {LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  aria-current={link === active ? "page" : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    setActive(link)
                    activeRef.current = LINKS.indexOf(link)
                  }}
                  className="inline-flex min-h-11 shrink-0 items-center rounded-lg px-2.5 py-1.5 text-sm font-normal whitespace-nowrap text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:bg-muted/60 hover:text-foreground focus-visible:bg-muted/60 focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
                >
                  {link}
                </a>
              ))}
            </nav>
          </>
        }
        end={
          <button
            type="button"
            onClick={() => setAlerts((value) => value + 1)}
            aria-label={`Notifications, ${alerts} unread`}
            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-normal whitespace-nowrap text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:bg-muted/60 hover:text-foreground focus-visible:bg-muted/60 focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            <Bell size={16} weight="light" aria-hidden />
            <span
              key={alerts}
              className="s02-reveal font-dotmatrix text-xs tabular-nums"
              style={{ animationDuration: "200ms" }}
            >
              {alerts}
            </span>
          </button>
        }
      />
      <p
        key={active}
        className="s02-reveal px-4 pt-3 font-dotmatrix text-xs text-muted-foreground sm:px-6"
        style={{ animationDuration: "200ms" }}
      >
        ACTIVE / {active.toUpperCase()} · ALERTS / {alerts}
      </p>
    </div>
  )
}

export default TopBarExample
