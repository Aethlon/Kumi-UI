import * as React from "react"

import { FallbackChain, type FallbackModel } from "@kumi/ui/fallback-chain"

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

const STAGES: FallbackModel[][] = [
  [
    { name: "claude-sonnet-4", status: "failed", latency: 812, detail: "Provider timeout after 800 ms" },
    { name: "gpt-5-mini", status: "ok", latency: 431 },
    { name: "llama-3.3-70b", status: "skipped", detail: "Not needed" },
  ],
  [
    { name: "claude-sonnet-4", status: "failed", latency: 812, detail: "Provider timeout after 800 ms" },
    { name: "gpt-5-mini", status: "failed", latency: 640, detail: "Rate limited, retry after 2 s" },
    { name: "llama-3.3-70b", status: "ok", latency: 902 },
  ],
  [
    { name: "claude-sonnet-4", status: "ok", latency: 388 },
    { name: "gpt-5-mini", status: "skipped", detail: "Not needed" },
    { name: "llama-3.3-70b", status: "skipped", detail: "Not needed" },
  ],
]

export default function FallbackChainDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const models = STAGES[stage] ?? STAGES[0]
  const okIndex = models.findIndex((model) => model.status === "ok")

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col gap-3">
      <FallbackChain
        key={stage}
        title="Summarize thread #A013F"
        responseLabel="Summary served"
        models={models}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SERVED BY MODEL #{okIndex + 1}
      </p>
    </div>
  )
}
