import * as React from "react"

import { GuardrailStatus, type GuardrailCheck } from "@kumi/ui/guardrail-status"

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

const STAGES: GuardrailCheck[][] = [
  [
    { label: "Prompt injection", status: "pass", detail: "0.02" },
    { label: "PII in output", status: "warn", detail: "1 FLAG" },
    { label: "Disallowed content", status: "pass" },
  ],
  [
    { label: "Prompt injection", status: "pass", detail: "0.01" },
    { label: "PII in output", status: "pass", detail: "0 FLAGS" },
    { label: "Disallowed content", status: "pass" },
  ],
  [
    { label: "Prompt injection", status: "pass", detail: "0.02" },
    { label: "PII in output", status: "warn", detail: "2 FLAGS" },
    { label: "Disallowed content", status: "blocked", detail: "HELD" },
  ],
]

export default function GuardrailStatusDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const checks = STAGES[stage] ?? STAGES[0]
  const verdict = checks.some((check) => check.status === "blocked")
    ? "BLOCKED"
    : checks.some((check) => check.status === "warn")
      ? "WARNING"
      : "CLEAR"

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <GuardrailStatus key={stage} checks={checks} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        VERDICT {verdict}
      </p>
    </div>
  )
}
