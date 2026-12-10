import * as React from "react"

import { ContextMeter } from "@kumi/ui/context-meter"
import { useDemoValues } from "@kumi/ui/playground"

type ContextMeterValues = { percent: number; showSegments: boolean }

const TOTAL = 128000
const BASE_SEGMENTS = [
  { label: "Files", tokens: 25600, color: "var(--rx-sky)" },
  { label: "Conversation", tokens: 15400, color: "var(--rx-emerald)" },
  { label: "Memory", tokens: 17900, color: "var(--brand)" },
  { label: "Tools", tokens: 9500, color: "var(--rx-amber)" },
]
const BASE_TOTAL = BASE_SEGMENTS.reduce((sum, s) => sum + s.tokens, 0)
const PERCENTS = [38, 57, 83, 64, 92, 47]

export default function ContextMeterDemo() {
  const v = useDemoValues<ContextMeterValues>("context-meter")
  const [percent, setPercent] = React.useState(v.percent)
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)
  const stepRef = React.useRef(0)
  const firstSyncRef = React.useRef(true)
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  /* Playground slider changes hand over permanently (skip the initial value). */
  React.useEffect(() => {
    if (firstSyncRef.current) {
      firstSyncRef.current = false
      return
    }
    setHanded(true)
    setPercent(v.percent)
  }, [v.percent])

  React.useEffect(() => {
    if (reduced || paused || handed) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % PERCENTS.length
      setPercent(PERCENTS[stepRef.current])
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced])

  const used = Math.round((percent / 100) * TOTAL)
  const segments = BASE_SEGMENTS.map((segment) => ({
    ...segment,
    tokens: Math.round((segment.tokens / BASE_TOTAL) * used),
  }))

  return (
    <div
      className="w-full max-w-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ContextMeter
        used={used}
        total={TOTAL}
        segments={v.showSegments ? segments : undefined}
      />
    </div>
  )
}
