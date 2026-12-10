import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentRunTimeline } from "@kumi/ui/agent-run-timeline"

const EVENTS = [
  {
    time: "00:00:04",
    title: "Plan approved",
    description: "Operator approved the 5-step consolidation plan.",
  },
  {
    time: "00:00:31",
    title: "Searched the repository",
    description: "Found 14 billing routes across 6 files.",
    tool: { name: "search_files", status: "complete" as const, duration: "0.8s" },
  },
  {
    time: "00:01:12",
    title: "Read the settings panels",
    tool: { name: "read_file", status: "complete" as const, duration: "1.4s" },
  },
  {
    time: "00:02:03",
    title: "Running the test suite",
    description: "Checkout and billing specs in progress.",
    tool: { name: "run_tests", status: "running" as const, duration: "12s" },
  },
]

function useLivingLoop(length: number, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [step, setStep] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)

  React.useEffect(() => {
    if (engaged || held || reduceMotion || length <= 1) return
    const id = window.setInterval(() => setStep((current) => (current + 1) % length), intervalMs)
    return () => window.clearInterval(id)
  }, [engaged, held, reduceMotion, length, intervalMs])

  return {
    step,
    handOver: () => setEngaged(true),
    holdProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocus: () => setHeld(true),
      onBlur: () => setHeld(false),
    },
  }
}

export default function AgentRunTimelineDemo() {
  const { step, handOver, holdProps } = useLivingLoop(5)

  return (
    <div {...holdProps} onPointerDownCapture={handOver} onKeyDownCapture={handOver}>
      <AgentRunTimeline
        runId="RUN-8F31K2"
        progress={{ done: step + 1, total: 5 }}
        onRetry={() => undefined}
        onCancel={() => undefined}
        events={EVENTS}
      />
    </div>
  )
}
