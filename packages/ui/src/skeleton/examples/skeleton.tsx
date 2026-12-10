import * as React from "react"

import { Skeleton } from "@kumi/ui/skeleton"

const LAYOUTS = ["media", "rows", "compact"] as const

/* Living example helpers: a calm deterministic loop that pauses on hover or
   focus, hands over permanently on interaction, and never runs when the user
   prefers reduced motion. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener?.("change", update)
    return () => query.removeEventListener?.("change", update)
  }, [])

  return reduced
}

function useLivingLoop(steps: number, intervalMs = 2600) {
  const reduced = usePrefersReducedMotion()
  const [step, setStep] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    if (reduced || held || paused) return
    const id = window.setInterval(
      () => setStep((value) => (value + 1) % steps),
      intervalMs,
    )
    return () => window.clearInterval(id)
  }, [reduced, held, paused, steps, intervalMs])

  return {
    step: reduced ? 0 : step,
    reduced,
    held,
    handOver: () => setHeld(true),
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    status: held ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "playing",
  }
}

export default function SkeletonDemo() {
  const loop = useLivingLoop(LAYOUTS.length)
  const layout = LAYOUTS[loop.step]

  return (
    <div
      data-autoplay={loop.status}
      data-layout={layout}
      className="grid w-full max-w-sm gap-3"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
      onPointerDown={() => loop.handOver()}
      onKeyDown={() => loop.handOver()}
    >
      <div
        key={layout}
        className="s02-list-in grid gap-3 rounded-xl bg-card p-4 shadow-[var(--shadow-card)]"
      >
        {layout === "media" ? (
          <>
            <Skeleton className="h-28 w-full rounded-lg" />
            <div className="flex items-center gap-3">
              <Skeleton className="size-9 shrink-0 rounded-full" />
              <div className="grid flex-1 gap-2">
                <Skeleton className="h-3.5 w-3/4 rounded-md" />
                <Skeleton className="h-3 w-1/2 rounded-md" />
              </div>
            </div>
          </>
        ) : layout === "rows" ? (
          <>
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex items-center gap-3">
                <Skeleton className="size-7 shrink-0 rounded-md" />
                <Skeleton className="h-3 flex-1 rounded-md" />
                <Skeleton className="h-5 w-12 shrink-0 rounded-full" />
              </div>
            ))}
          </>
        ) : (
          <>
            <Skeleton className="h-4 w-2/3 rounded-md" />
            <Skeleton className="h-3 w-full rounded-md" />
            <Skeleton className="h-3 w-5/6 rounded-md" />
          </>
        )}
      </div>
      <p aria-hidden className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Loading / {layout}
      </p>
    </div>
  )
}
