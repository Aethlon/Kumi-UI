import * as React from "react"

import { CronCard } from "@kumi/ui/cron-card"

const LOOP_MS = 2600

function useReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener?.("change", onChange)
    return () => mq.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

export default function CronCardExample() {
  const [enabled, setEnabled] = React.useState(true)
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const next = React.useMemo(() => {
    const date = new Date()
    date.setHours(9, 0, 0, 0)
    if (date.getTime() <= Date.now()) date.setDate(date.getDate() + 1)
    return date
  }, [])

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => setEnabled((value) => !value), LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={() => setAuto(false)}
    >
      <CronCard
        label="nightly-report"
        expression="0 9 * * 1-5"
        human="Weekdays at 09:00"
        nextRun={next}
        lastRun="2026-01-14T09:00:00"
        enabled={enabled}
        onToggle={setEnabled}
      />
    </div>
  )
}
