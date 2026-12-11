import * as React from "react"

import { PillTabs, PillTabsContent, PillTabsList, PillTabsTrigger } from "@kumi/ui/pill-tabs"

const VIEWS = {
  overview: {
    body: "System overview with live aggregate state across relays.",
    meta: "NODES / 12 — RELAYS / 4",
  },
  telemetry: {
    body: "Streaming values from active relay channels.",
    meta: "UPLINK / 99.2% — JITTER / 0.4MS",
  },
  logs: {
    body: "Recent operator and system events.",
    meta: "LAST EVENT / 08:41:32",
  },
} as const

type ViewValue = keyof typeof VIEWS
const ORDER: ViewValue[] = ["overview", "telemetry", "logs"]

/* Living preview: calm 2.6s autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, static under
   prefers-reduced-motion, timers cleaned up on unmount. */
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
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function PillTabsDemo() {
  const [value, setValue] = React.useState<ViewValue>("overview")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % ORDER.length
    setValue(ORDER[stageRef.current])
  })

  return (
    <div {...loop} className="flex w-full flex-col gap-6">
      <PillTabs
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string" && next in VIEWS) setValue(next as ViewValue)
        }}
        className="max-w-md"
      >
        <PillTabsList aria-label="View">
          <PillTabsTrigger value="overview">Overview</PillTabsTrigger>
          <PillTabsTrigger value="telemetry">Telemetry</PillTabsTrigger>
          <PillTabsTrigger value="logs">Logs</PillTabsTrigger>
        </PillTabsList>
        {Object.entries(VIEWS).map(([viewValue, view]) => (
          <PillTabsContent key={viewValue} value={viewValue} className="mt-5">
            <p className="text-sm font-normal text-muted-foreground">{view.body}</p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{view.meta}</p>
          </PillTabsContent>
        ))}
      </PillTabs>
      <PillTabs defaultValue="overview" className="max-w-md">
        <PillTabsList size="sm" aria-label="Status filter">
          <PillTabsTrigger size="sm" value="overview">
            All
          </PillTabsTrigger>
          <PillTabsTrigger size="sm" value="telemetry">
            Active
          </PillTabsTrigger>
          <PillTabsTrigger size="sm" value="logs" disabled>
            Archived
          </PillTabsTrigger>
        </PillTabsList>
      </PillTabs>
    </div>
  )
}
