import * as React from "react"

import { AgentWorkbench, type WorkbenchStep } from "@kumi/ui/agent-workbench"

/* Click a column header (Given / Tools / Output) to move the active marker —
   the brand dot and label shift with an eased colour tween. */
export default function AgentWorkbenchDemo() {
  const [step, setStep] = React.useState<WorkbenchStep>("tools")

  return (
    <div className="flex w-full flex-col gap-3">
      <AgentWorkbench
        requester={{ name: "Maya Chen", detail: "RUN #A013F · RELAY-0420" }}
        agent={{ name: "Coder", role: "Implementation" }}
        files={["checkout/retry.ts", "runbook-0420.md", "telemetry/export.csv"]}
        tools={[
          { name: "search_code", status: "done" },
          { name: "edit_file", status: "running" },
          { name: "run_tests", status: "idle" },
        ]}
        onStepChange={setStep}
        output={{
          title: "Patch ready for review",
          body: "Caps retry backoff at 2s with jitter and stops the checkout retry storm behind RELAY-0420.",
          meta: "2 FILES · RUN #A013F",
        }}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Active column · {step}
      </p>
    </div>
  )
}
