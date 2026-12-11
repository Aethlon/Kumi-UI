import * as React from "react"

import { ParallelAttempts, type ParallelAttempt } from "@kumi/ui/parallel-attempts"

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

const BASE: Omit<ParallelAttempt, "winner">[] = [
  { id: "a1", model: "claude-4.5-sonnet", progress: 100, score: 0.94, latency: "1.8s", cost: "$0.04", summary: "Minimal patch + regression specs for edge 4xx drops." },
  { id: "a2", model: "gpt-5-codex", progress: 100, score: 0.89, latency: "1.4s", cost: "$0.05", summary: "Clean refactor; omitted empty-array guard." },
  { id: "a3", model: "gemini-2.5-pro", progress: 84, latency: "2.1s", cost: "$0.02", summary: "Running final property-based test shard…" },
]

const WINNERS = ["a1", "a2", "a3"] as const

export default function ParallelAttemptsDemo() {
  const [stage, setStage] = React.useState(0)
  const [picked, setPicked] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % WINNERS.length))
  const winnerId = WINNERS[stage] ?? "a1"
  const attempts: ParallelAttempt[] = BASE.map((attempt) => ({
    ...attempt,
    winner: attempt.id === winnerId,
    progress: attempt.id === "a3" && winnerId !== "a3" ? 84 : 100,
    score: attempt.id === "a3" && winnerId === "a3" ? 0.97 : attempt.score,
  }))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <ParallelAttempts
        key={winnerId}
        title="Best-of-3 generation"
        subtitle="Click any candidate to pick the winner"
        attempts={attempts}
        onSelectWinner={setPicked}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground uppercase"
      >
        {picked ? `Picked / ${picked}` : "Pick a candidate to inspect it"}
      </p>
    </div>
  )
}
