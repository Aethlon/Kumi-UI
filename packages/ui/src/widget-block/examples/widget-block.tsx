import * as React from "react"
import { GaugeIcon as Gauge } from "@kumi/icons"

import { WidgetBlock, type WidgetBlockStatus } from "@kumi/ui/widget-block"

const STEPS: {
  status: WidgetBlockStatus
  statusLabel: string
  metric: string
  delta: string
  meta: string
}[] = [
  {
    status: "live",
    statusLabel: "Live",
    metric: "12,480",
    delta: "+8.2% VS YESTERDAY",
    meta: "LIVE · UPDATED 08:42",
  },
  {
    status: "live",
    statusLabel: "Live",
    metric: "12,612",
    delta: "+8.4% VS YESTERDAY",
    meta: "LIVE · UPDATED 08:43",
  },
  {
    status: "warn",
    statusLabel: "Paused",
    metric: "12,612",
    delta: "STREAM PAUSED BY OPERATOR",
    meta: "PAUSED · LAST 08:43",
  },
  {
    status: "live",
    statusLabel: "Live",
    metric: "12,701",
    delta: "+8.6% VS YESTERDAY",
    meta: "LIVE · REFRESHED 08:44",
  },
]

const BARS = [38, 52, 44, 66, 58, 74, 62, 84, 70, 92]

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
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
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

export function WidgetBlockExample() {
  const [stepIndex, setStepIndex] = React.useState(0)
  const [refreshes, setRefreshes] = React.useState(0)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STEPS.length
    setStepIndex(stageRef.current)
  })
  const step = STEPS[stepIndex % STEPS.length] ?? STEPS[0]
  const status = step?.status ?? "live"

  const actions = [
    {
      id: "pause",
      label: "Pause updates",
      shortcut: "⌥P",
      onSelect: () => {
        stageRef.current = 2
        setStepIndex(2)
      },
    },
    {
      id: "resume",
      label: "Resume live stream",
      shortcut: "⌥R",
      onSelect: () => {
        stageRef.current = 3
        setStepIndex(3)
      },
    },
    {
      id: "refresh",
      label: "Refresh now",
      onSelect: () => {
        setRefreshes((count) => count + 1)
        if (status !== "warn") {
          stageRef.current = 3
          setStepIndex(3)
        }
      },
    },
    {
      id: "remove",
      label: "Remove from dashboard",
      destructive: true,
      onSelect: () => {
        stageRef.current = 2
        setStepIndex(2)
      },
    },
  ]

  return (
    <div
      {...loop.loopProps}
      className="flex w-full max-w-md flex-col gap-3 p-2"
    >
      <WidgetBlock
        title="Signups"
        subtitle="Last 24 hours"
        icon={<Gauge size={16} weight="light" aria-hidden="true" />}
        status={status}
        statusLabel={step?.statusLabel ?? "Live"}
        meta={
          <span key={step?.meta} className="s02-overlay-in">
            {step?.meta}
            {refreshes > 0 ? ` · ${refreshes} REFRESHED` : ""}
          </span>
        }
        actions={actions}
      >
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-2xl font-normal text-foreground">
              <span key={step?.metric} className="s02-overlay-in inline-block">
                {step?.metric}
              </span>
            </p>
            <p className="mt-0.5 font-dotmatrix text-xs text-muted-foreground">
              {step?.delta}
            </p>
          </div>
          <div aria-hidden="true" className="flex shrink-0 items-end gap-1">
            {BARS.map((height, index) => (
              <span
                key={index}
                className="s02-overlay-in w-1.5 rounded-sm bg-brand/70"
                style={{
                  height: `${height / 3}px`,
                  animationDelay: `${Math.min(index * 30, 270)}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </WidgetBlock>

      <WidgetBlock
        size="compact"
        title="Weekly active"
        subtitle="No menu, no footer"
        status="idle"
        statusLabel="Idle"
      >
        <p className="text-sm font-normal text-muted-foreground">
          No data in this range yet.
        </p>
      </WidgetBlock>
    </div>
  )
}

export default WidgetBlockExample
