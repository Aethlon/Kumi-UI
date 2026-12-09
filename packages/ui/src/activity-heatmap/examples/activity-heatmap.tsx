import { ActivityHeatmap } from "@kumi/ui/activity-heatmap"

/* Sample data: 52 weeks ending today, weekday-heavy with a release burst
   every six weeks and a quiet fortnight in the middle. Deterministic, so the
   demo shows the same year on every render. */
const WEEKS = 52
const DAY_MS = 86_400_000

const start = new Date()
start.setHours(0, 0, 0, 0)
start.setDate(start.getDate() - (WEEKS * 7 - 1))
start.setDate(start.getDate() - start.getDay())

const levels = Array.from({ length: WEEKS * 7 }, (_, index) => {
  const weekday = (start.getDay() + index) % 7
  const weekend = weekday === 0 || weekday === 6
  const noise = Math.abs(Math.sin(index * 1.7) * 1000) % 1
  const release = index % 42 < 4 ? 2 : 0
  const quiet = index > 250 && index < 268 ? -2 : 0
  const baseline = weekend ? 0.4 : 1.8
  return Math.max(0, Math.min(4, Math.round(baseline + release + quiet + noise * 1.6)))
})

export default function ActivityHeatmapDemo() {
  return <ActivityHeatmap levels={levels} startDate={start} />
}
