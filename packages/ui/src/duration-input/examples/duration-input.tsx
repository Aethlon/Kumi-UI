import * as React from "react"

import { DurationInput } from "@kumi/ui/duration-input"
import { Badge } from "@kumi/ui/badge"

const STAGES = [5400, 3720, 900, 7200] as const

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

export default function DurationInputDemo() {
  const [seconds, setSeconds] = React.useState<number>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setSeconds(STAGES[stageRef.current])
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <DurationInput
        label="Session length"
        value={seconds}
        onValueChange={(next) => {
          loop.handOver()
          setSeconds(next)
        }}
      />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground" aria-live="polite">
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-sky" />
        Total{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {seconds}s
        </Badge>
      </p>
      <DurationInput label="No seconds" defaultValue={3720} showSeconds={false} />
      <DurationInput label="Disabled" defaultValue={600} disabled />
    </div>
  )
}
