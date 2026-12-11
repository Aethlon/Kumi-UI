import * as React from "react"

import { AdminBar, AdminBarItem } from "@kumi/ui/admin-bar"
import { cn } from "@kumi/utils"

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

export function AdminBarExample() {
  const [maintenance, setMaintenance] = React.useState(false)
  const [reviews, setReviews] = React.useState(3)
  const loop = useLivingLoop(() => setMaintenance((value) => !value))

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <AdminBar
        start={
          <>
            <span className="inline-flex shrink-0 items-center gap-2 pl-1 font-dotmatrix text-xs font-normal whitespace-nowrap">
              <span
                aria-hidden
                className={cn(
                  "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  maintenance ? "bg-rx-amber" : "bg-rx-emerald",
                )}
              />
              ADMIN / {maintenance ? "MAINTENANCE" : "LIVE"}
            </span>
            <AdminBarItem href="#console" active>
              Console
            </AdminBarItem>
            <AdminBarItem href="#audit">Audit log</AdminBarItem>
          </>
        }
        end={
          <>
            <button
              type="button"
              aria-pressed={maintenance}
              onClick={() => {
                loop.handOver()
                setMaintenance((value) => !value)
              }}
              className="inline-flex min-h-6 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs font-normal whitespace-nowrap opacity-80 transition-[opacity,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:opacity-100 hover:underline hover:underline-offset-4 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-60 motion-reduce:transition-none"
            >
              {maintenance ? "Resume traffic" : "Maintenance mode"}
            </button>
            <AdminBarItem
              href="#review"
              onClick={(event) => {
                event.preventDefault()
                loop.handOver()
                setReviews((value) => value + 1)
              }}
            >
              Review ({reviews})
            </AdminBarItem>
            <AdminBarItem href="#exit">Exit admin</AdminBarItem>
          </>
        }
      />
    </div>
  )
}

export default AdminBarExample
