import * as React from "react"

import { BuildLog, type BuildLogStep } from "@kumi/ui/build-log"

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

const STAGES: BuildLogStep[][] = [
  [
    { id: "install", label: "Install dependencies", status: "done", durationMs: 2400, detail: "cached" },
    { id: "compile", label: "Compile TypeScript", status: "running" },
    { id: "test", label: "Run test suite", status: "pending", detail: "361 suites" },
    { id: "package", label: "Package bundle", status: "pending" },
    { id: "deploy", label: "Deploy preview", status: "skipped", detail: "main only" },
  ],
  [
    { id: "install", label: "Install dependencies", status: "done", durationMs: 2400, detail: "cached" },
    { id: "compile", label: "Compile TypeScript", status: "done", durationMs: 820 },
    { id: "test", label: "Run test suite", status: "running" },
    { id: "package", label: "Package bundle", status: "pending" },
    { id: "deploy", label: "Deploy preview", status: "skipped", detail: "main only" },
  ],
  [
    { id: "install", label: "Install dependencies", status: "done", durationMs: 2400, detail: "cached" },
    { id: "compile", label: "Compile TypeScript", status: "done", durationMs: 820 },
    { id: "test", label: "Run test suite", status: "done", durationMs: 3100 },
    { id: "package", label: "Package bundle", status: "running" },
    { id: "deploy", label: "Deploy preview", status: "skipped", detail: "main only" },
  ],
  [
    { id: "install", label: "Install dependencies", status: "done", durationMs: 2400, detail: "cached" },
    { id: "compile", label: "Compile TypeScript", status: "done", durationMs: 820 },
    { id: "test", label: "Run test suite", status: "done", durationMs: 3100 },
    { id: "package", label: "Package bundle", status: "done", durationMs: 640 },
    { id: "deploy", label: "Deploy preview", status: "skipped", detail: "main only" },
  ],
]

export default function BuildLogExample() {
  const [stage, setStage] = React.useState(0)
  const [selected, setSelected] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <BuildLog
        steps={STAGES[stage] ?? STAGES[0]}
        onStepClick={(step) => setSelected(`${step.label} - ${step.status}`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Selected: {selected ?? "none"}
      </p>
    </div>
  )
}
