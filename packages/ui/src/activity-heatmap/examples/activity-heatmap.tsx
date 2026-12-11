import * as React from "react"

import { ActivityHeatmap } from "@kumi/ui/activity-heatmap"

/* Sample data: 52 weeks ending today, weekday-heavy with a release burst
   every six weeks and a quiet fortnight in the middle. Three deterministic
   shifts rotate so the demo shows the same year shapes on every visit. */
const WEEKS = 52

const start = new Date()
start.setHours(0, 0, 0, 0)
start.setDate(start.getDate() - (WEEKS * 7 - 1))
start.setDate(start.getDate() - start.getDay())

function buildLevels(shift: number) {
  return Array.from({ length: WEEKS * 7 }, (_, index) => {
    const weekday = (start.getDay() + index) % 7
    const weekend = weekday === 0 || weekday === 6
    const noise = Math.abs(Math.sin((index + shift * 37) * 1.7) * 1000) % 1
    const release = (index + shift * 13) % 42 < 4 ? 2 : 0
    const quiet = index > 250 && index < 268 ? -2 : 0
    const baseline = weekend ? 0.4 : 1.8
    return Math.max(0, Math.min(4, Math.round(baseline + release + quiet + noise * 1.6)))
  })
}

const VARIANTS = [buildLevels(0), buildLevels(1), buildLevels(2)]

export default function ActivityHeatmapDemo() {
  const [variant, setVariant] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => setVariant((value) => (value + 1) % VARIANTS.length), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="w-full max-w-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <ActivityHeatmap levels={VARIANTS[variant]} startDate={start} />
    </div>
  )
}
