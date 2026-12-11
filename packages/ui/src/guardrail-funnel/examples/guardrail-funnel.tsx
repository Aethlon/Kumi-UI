import * as React from "react"

import { GuardrailFunnel } from "@kumi/ui/guardrail-funnel"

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

const STAGES = [
  [
    { label: "Incoming prompts", incoming: 12480, blocked: 312 },
    { label: "Policy checks", incoming: 12168, blocked: 148 },
    { label: "PII scan", incoming: 12020, blocked: 86 },
    { label: "Output filter", incoming: 11934, blocked: 204 },
    { label: "Delivered", incoming: 11730, blocked: 0 },
  ],
  [
    { label: "Incoming prompts", incoming: 12480, blocked: 184 },
    { label: "Policy checks", incoming: 12296, blocked: 72 },
    { label: "PII scan", incoming: 12224, blocked: 38 },
    { label: "Output filter", incoming: 12186, blocked: 96 },
    { label: "Delivered", incoming: 12090, blocked: 0 },
  ],
  [
    { label: "Incoming prompts", incoming: 12480, blocked: 512 },
    { label: "Policy checks", incoming: 11968, blocked: 243 },
    { label: "PII scan", incoming: 11725, blocked: 164 },
    { label: "Output filter", incoming: 11561, blocked: 318 },
    { label: "Delivered", incoming: 11243, blocked: 0 },
  ],
] as const

export default function GuardrailFunnelDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const stages = STAGES[stage] ?? STAGES[0]
  const delivered = stages[stages.length - 1]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <GuardrailFunnel key={stage} stages={stages.map((item) => ({ ...item }))} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        DELIVERED {delivered?.incoming.toLocaleString("en-US") ?? 0}
      </p>
    </div>
  )
}
