import * as React from "react"

import { RunHistory, type RunRecord } from "@kumi/ui/run-history"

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

const RUNS: RunRecord[] = [
  {
    id: "run-8f31k2",
    title: "Consolidate billing settings",
    status: "running",
    outcome: "Step 4 of 6",
    duration: "2m 14s",
    tokens: 18420,
    time: "09:41",
  },
  {
    id: "run-7c02a9",
    title: "Fix flaky checkout tests",
    status: "complete",
    outcome: "Merged · 3 files",
    duration: "6m 03s",
    tokens: 41208,
    time: "08:17",
  },
  {
    id: "run-61bd44",
    title: "Rotate expired API keys",
    status: "paused",
    outcome: "Waiting for approval",
    duration: "48s",
    tokens: 3910,
    time: "Yesterday",
  },
  {
    id: "run-54e90c",
    title: "Draft release notes for v0.4",
    status: "complete",
    outcome: "Published",
    duration: "1m 37s",
    tokens: 9874,
    time: "Yesterday",
  },
  {
    id: "run-49aa17",
    title: "Migrate settings panels",
    status: "error",
    outcome: "Failed at test step",
    duration: "3m 52s",
    tokens: 22140,
    time: "Mon",
  },
]

export default function RunHistoryDemo() {
  const demoRef = React.useRef<HTMLDivElement>(null)
  const cursor = React.useRef(0)
  const { autoplay, interactionProps } = useLivingLoop(() => {
    const rows = demoRef.current?.querySelectorAll<HTMLButtonElement>('ul[aria-label="Past runs"] button')
    if (!rows?.length) return
    cursor.current = (cursor.current + 1) % rows.length
    rows[cursor.current]?.click()
  })

  return (
    <div
      ref={demoRef}
      data-autoplay={autoplay}
      className="flex w-full justify-center"
      {...interactionProps}
    >
      <RunHistory defaultActiveId="run-8f31k2" runs={RUNS} />
    </div>
  )
}
