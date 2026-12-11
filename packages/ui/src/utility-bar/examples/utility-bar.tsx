import * as React from "react"

import { UtilityBar, UtilityBarItem } from "@kumi/ui/utility-bar"

const REGIONS = ["EU-CENTRAL", "US-EAST", "AP-SOUTH"] as const

/* Deterministic stage the living example steps through: region advances and
   the third stage degrades uptime so the warning tone is visible. */
const STAGES: Array<{ region: number; maintenance: boolean }> = [
  { region: 0, maintenance: false },
  { region: 1, maintenance: false },
  { region: 2, maintenance: true },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
    onKeyDownCapture: () => setHandedOver(true),
  }
}

const TEXT_BUTTON =
  "inline-flex min-h-11 shrink-0 cursor-pointer touch-manipulation items-center rounded-md font-dotmatrix text-xs font-normal whitespace-nowrap text-muted-foreground transition-[color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:min-h-8 motion-reduce:transition-none motion-reduce:active:scale-100"

export function UtilityBarExample() {
  const [regionIndex, setRegionIndex] = React.useState(0)
  const [maintenance, setMaintenance] = React.useState(false)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    const stage = STAGES[stageRef.current]!
    setRegionIndex(stage.region)
    setMaintenance(stage.maintenance)
  })

  return (
    <div {...loop} className="w-full min-w-0">
      <UtilityBar
        start={
          <>
            <UtilityBarItem tone="foreground">ENV / PRODUCTION</UtilityBarItem>
            <button
              type="button"
              onClick={() => setRegionIndex((value) => (value + 1) % REGIONS.length)}
              className={TEXT_BUTTON}
              aria-label={`Region ${REGIONS[regionIndex]}. Activate to cycle region.`}
            >
              REGION / {REGIONS[regionIndex]}
            </button>
            <UtilityBarItem tone={maintenance ? "warning" : "brand"}>
              UPTIME / {maintenance ? "DEGRADED" : "99.98%"}
            </UtilityBarItem>
          </>
        }
        end={
          <button
            type="button"
            aria-pressed={maintenance}
            onClick={() => setMaintenance((value) => !value)}
            className={`${TEXT_BUTTON} px-1.5`}
          >
            {maintenance ? "Clear maintenance" : "Simulate maintenance"}
          </button>
        }
      />
    </div>
  )
}

export default UtilityBarExample
