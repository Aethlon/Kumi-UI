import * as React from "react"

import { ActionRow } from "@kumi/ui/action-row"
import { Button } from "@kumi/ui/button"

const STAGES = [
  { label: "Unsaved changes", dot: "bg-rx-amber" },
  { label: "Saving", dot: "bg-rx-sky" },
  { label: "Saved - 08:42", dot: "bg-rx-emerald" },
] as const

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

export default function ActionRowExample() {
  const [status, setStatus] = React.useState<{ label: string; dot: string }>(STAGES[0])
  const [boxed, setBoxed] = React.useState(false)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setStatus(STAGES[stageRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Action row surface">
        <Button
          type="button"
          size="sm"
          variant={!boxed ? "default" : "secondary"}
          aria-pressed={!boxed}
          onClick={() => setBoxed(false)}
          className="min-h-11 flex-1 sm:min-h-8 sm:flex-none"
        >
          Hairline
        </Button>
        <Button
          type="button"
          size="sm"
          variant={boxed ? "default" : "secondary"}
          aria-pressed={boxed}
          onClick={() => setBoxed(true)}
          className="min-h-11 flex-1 sm:min-h-8 sm:flex-none"
        >
          Boxed
        </Button>
      </div>
      <ActionRow
        variant={boxed ? "boxed" : "default"}
        leading={
          <span className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden
              data-slot="action-row-status-dot"
              className={`size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none ${status.dot}`}
            />
            <span
              key={status.label}
              className="s02-reveal truncate font-dotmatrix text-xs tracking-wider uppercase"
              style={{ animationDuration: "200ms" }}
            >
              {status.label}
            </span>
          </span>
        }
      >
        <Button
          type="button"
          variant="ghost"
          onClick={() => setStatus({ label: "Discarded", dot: "bg-rx-rose" })}
          className="min-h-11 sm:min-h-8"
        >
          Discard
        </Button>
        <Button
          type="button"
          onClick={() => setStatus(STAGES[2])}
          className="min-h-11 sm:min-h-8"
        >
          Save changes
        </Button>
      </ActionRow>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Status: {status.label}
      </p>
    </div>
  )
}
