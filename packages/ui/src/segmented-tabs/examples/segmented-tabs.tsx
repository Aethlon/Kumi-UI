import * as React from "react"

import { SegmentedTabs, SegmentedTabsContent, SegmentedTabsList, SegmentedTabsTrigger } from "@kumi/ui/segmented-tabs"

const VIEWS = {
  day: { body: "Aggregated across the last 24 hours.", meta: "WINDOW / 24H — SAMPLES / 1,440" },
  week: { body: "Aggregated across the last 7 days, grouped by day.", meta: "WINDOW / 7D — SAMPLES / 10,080" },
  month: { body: "Aggregated across the last 30 days, grouped by week.", meta: "WINDOW / 30D — SAMPLES / 43,200" },
} as const

type ViewValue = keyof typeof VIEWS
const ORDER: ViewValue[] = ["day", "week", "month"]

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

export default function SegmentedTabsDemo() {
  const [value, setValue] = React.useState<ViewValue>("day")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % ORDER.length
    setValue(ORDER[stageRef.current])
  })

  return (
    <div {...loop}>
      <SegmentedTabs
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string" && next in VIEWS) setValue(next as ViewValue)
        }}
        className="max-w-md"
      >
        <SegmentedTabsList aria-label="Time window">
          <SegmentedTabsTrigger value="day">Day</SegmentedTabsTrigger>
          <SegmentedTabsTrigger value="week">Week</SegmentedTabsTrigger>
          <SegmentedTabsTrigger value="month">Month</SegmentedTabsTrigger>
        </SegmentedTabsList>
        {Object.entries(VIEWS).map(([viewValue, view]) => (
          <SegmentedTabsContent key={viewValue} value={viewValue} className="mt-5">
            <p className="text-sm font-normal text-muted-foreground">{view.body}</p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{view.meta}</p>
          </SegmentedTabsContent>
        ))}
      </SegmentedTabs>
    </div>
  )
}
