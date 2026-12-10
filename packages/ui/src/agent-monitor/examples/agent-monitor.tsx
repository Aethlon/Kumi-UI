import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentMonitor } from "@kumi/ui/agent-monitor"

const BASE_STEPS = [
  { label: "Read relay.ts contract", tool: "read_file" },
  { label: "Drafted heartbeat patch", tool: "edit_file" },
  { label: "Typecheck passed", tool: "bun run typecheck" },
]

const CURRENT_STEPS = [
  { step: "Applying the heartbeat patch to 3 files", tool: "git apply" },
  { step: "Running the relay test suite", tool: "run_tests" },
  { step: "Summarising the failure diff", tool: "read_file" },
]

/* Calm autoplay: walks the current step every 2.6s, pauses on hover/focus and
   hands over for good once the user approves or denies. Reduced motion stays
   static. */
function useLivingDemo(tick: () => void, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver, intervalMs])

  return {
    "data-living": reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

/* The timer runs live; approving or denying appends a finished step and the
   checklist + stats update in place. Undo from the approval line returns to
   the pending prompt. */
export default function AgentMonitorDemo() {
  const [decision, setDecision] = React.useState<"pending" | "approved" | "denied">("pending")
  const [stepIndex, setStepIndex] = React.useState(0)
  const living = useLivingDemo(() =>
    setStepIndex((current) => (current + 1) % CURRENT_STEPS.length),
  )
  const current = CURRENT_STEPS[stepIndex]

  const finishedSteps =
    decision === "approved"
      ? [...BASE_STEPS, { label: "Applied heartbeat patch", tool: "git apply" }]
      : BASE_STEPS

  return (
    <div {...living} className="flex w-full max-w-md flex-col gap-3">
      <AgentMonitor
        name="Coder"
        role="Implementation agent"
        status={decision === "denied" ? "Paused" : "Running"}
        currentStep={current.step}
        currentTool={current.tool}
        elapsedSeconds={74}
        costSoFar={0.42}
        tokensSoFar={21_340}
        finishedSteps={finishedSteps}
        approvalTitle="Apply patch to 3 files"
        approvalDescription="Coder wants to write the heartbeat fix before running the test suite."
        command="git apply relay-heartbeat.patch --stat"
        onApprove={() => setDecision("approved")}
        onDeny={() => setDecision("denied")}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        {decision === "pending" ? "Awaiting operator" : `Decision · ${decision}`}
      </p>
    </div>
  )
}
