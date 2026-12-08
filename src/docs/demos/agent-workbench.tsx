import { AgentWorkbench } from "@/components/ui/agent-workbench"

export default function AgentWorkbenchDemo() {
  return (
    <AgentWorkbench
      requester={{ name: "Maya Chen", detail: "RUN #A013F · RELAY-0420" }}
      agent={{ name: "Coder", role: "Implementation" }}
      files={["checkout/retry.ts", "runbook-0420.md", "telemetry/export.csv"]}
      tools={[
        { name: "search_code", status: "done" },
        { name: "edit_file", status: "running" },
        { name: "run_tests", status: "idle" },
      ]}
      activeStep="tools"
      output={{
        title: "Patch ready for review",
        body: "Caps retry backoff at 2s with jitter and stops the checkout retry storm behind RELAY-0420.",
        meta: "2 FILES · RUN #A013F",
      }}
    />
  )
}
