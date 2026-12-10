import * as React from "react"

import { CaseModel } from "@kumi/ui/case-model"
import type { CaseStage } from "@kumi/ui/case-model"

const STAGES: CaseStage[] = [
  {
    id: "triage",
    title: "Incident triage",
    milestone: "Root cause isolated",
    tasks: [
      { id: "c1", label: "Collect error spans", state: "done" },
      { id: "c2", label: "Confirm blast radius", state: "active" },
      { id: "c3", label: "Page on-call SRE", state: "guarded", discretionary: true },
    ],
  },
  {
    id: "remediate",
    title: "Remediation",
    milestone: "Canary verified",
    tasks: [
      { id: "c4", label: "Draft config patch", state: "active" },
      { id: "c5", label: "Rollback backup snapshot", state: "guarded", discretionary: true },
    ],
  },
]

const TASK_COUNT = STAGES.reduce((sum, stage) => sum + stage.tasks.length, 0)
const LOOP_MS = 2800

/* Living demo loop: rotates one case task per 2.8s. Hover/focus pauses it,
   any click hands over for good, and reduced motion never starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

function stagesAt(tick: number): CaseStage[] {
  let seen = 0
  return STAGES.map((stage) => ({
    ...stage,
    tasks: stage.tasks.map((task) => {
      const isTarget = seen === tick % TASK_COUNT
      seen += 1
      if (!isTarget) return task
      return { ...task, state: task.state === "done" ? "active" : "done" }
    }),
  }))
}

export function CaseModelExample() {
  const [tick, setTick] = React.useState(0)
  const { handOver, pauseProps } = useLivingLoop(() => setTick((value) => value + 1))

  return (
    <div className="w-full" onClickCapture={handOver} {...pauseProps}>
      <CaseModel key={tick} stages={stagesAt(tick)} />
    </div>
  )
}

export default CaseModelExample
