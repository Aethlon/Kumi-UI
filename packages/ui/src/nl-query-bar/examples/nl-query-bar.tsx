import * as React from "react"

import { NlQueryBar } from "@kumi/ui/nl-query-bar"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const QUERIES = ["Revenue by quarter", "Churn by segment", "Active users this month"] as const

function countFor(query: string) {
  const lower = query.toLowerCase()
  if (lower.includes("revenue")) return 128
  if (lower.includes("churn")) return 37
  if (lower.includes("user")) return 84
  return 42
}

export default function NlQueryBarDemo() {
  const [value, setValue] = React.useState("")
  const [resultCount, setResultCount] = React.useState<number | undefined>(undefined)
  const stageRef = React.useRef<HTMLDivElement>(null)

  const loop = useLivingLoop(() => {
    const index = QUERIES.indexOf(value as (typeof QUERIES)[number])
    const nextQuery = QUERIES[(index + 1) % QUERIES.length] ?? QUERIES[0]
    setValue(nextQuery)
    window.requestAnimationFrame(() => {
      stageRef.current
        ?.querySelector<HTMLButtonElement>('button[type="submit"]')
        ?.click()
    })
  })

  return (
    <div {...loop.loopProps} ref={stageRef} className="w-full max-w-md">
      <NlQueryBar
        value={value}
        onValueChange={setValue}
        suggestions={[...QUERIES]}
        resultCount={resultCount}
        onAsk={(query) => setResultCount(countFor(query))}
      />
    </div>
  )
}
