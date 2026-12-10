import * as React from "react"

import { RunTrace, type RunTraceSpan } from "@kumi/ui/run-trace"

/** Calm autoplay: pauses on hover/focus, hands over permanently on interaction. */
function useLivingLoop(tick: () => void, intervalMs = 2600) {
  const [reduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const autoplay = !reduceMotion && !paused && !engaged
  const tickRef = React.useRef(tick)

  React.useEffect(() => {
    tickRef.current = tick
  }, [tick])

  React.useEffect(() => {
    if (!autoplay) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [autoplay, intervalMs])

  return {
    autoplay,
    interactionProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: () => setEngaged(true),
    },
  }
}

const SPANS: RunTraceSpan[] = [
  { label: "run", start: 0, duration: 92, tone: "mono", meta: "9.2s" },
  { label: "plan", start: 2, duration: 14, depth: 1, tone: "sky", meta: "1.4s" },
  { label: "retrieve", start: 18, duration: 30, depth: 1, tone: "violet", meta: "3.0s" },
  { label: "draft", start: 50, duration: 28, depth: 1, tone: "emerald", meta: "2.8s" },
  { label: "verify", start: 80, duration: 12, depth: 1, tone: "amber", meta: "1.2s" },
]

export default function RunTraceDemo() {
  const [span, setSpan] = React.useState("none")
  const demoRef = React.useRef<HTMLDivElement>(null)
  const cursor = React.useRef(0)
  const { autoplay, interactionProps } = useLivingLoop(() => {
    const rows = demoRef.current?.querySelectorAll<HTMLButtonElement>("button[aria-pressed]")
    if (!rows?.length) return
    cursor.current = (cursor.current + 1) % rows.length
    rows[cursor.current]?.click()
  })

  return (
    <div
      ref={demoRef}
      data-autoplay={autoplay}
      className="flex w-full min-w-0 flex-col gap-3"
      {...interactionProps}
    >
      <RunTrace spans={SPANS} subtitle="RUN-0420" onSelect={(next) => setSpan(next.label)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {span.toUpperCase()}
      </p>
    </div>
  )
}
