import * as React from "react"

import { AgentMonitor } from "@kumi/ui/agent-monitor"

const BASE_STEPS = [
  { label: "Read relay.ts contract", tool: "read_file" },
  { label: "Drafted heartbeat patch", tool: "edit_file" },
  { label: "Typecheck passed", tool: "bun run typecheck" },
]

/* The timer runs live; approving or denying appends a finished step and the
   checklist + stats update in place. Undo from the approval line returns to
   the pending prompt. */
export default function AgentMonitorDemo() {
  const [decision, setDecision] = React.useState<"pending" | "approved" | "denied">("pending")

  const finishedSteps =
    decision === "approved"
      ? [...BASE_STEPS, { label: "Applied heartbeat patch", tool: "git apply" }]
      : BASE_STEPS

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AgentMonitor
        name="Coder"
        role="Implementation agent"
        status={decision === "denied" ? "Paused" : "Running"}
        currentStep={
          decision === "approved"
            ? "Running the relay test suite"
            : decision === "denied"
              ? "Waiting for a new instruction"
              : "Applying the heartbeat patch to 3 files"
        }
        currentTool={decision === "approved" ? "run_tests" : "git apply"}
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
