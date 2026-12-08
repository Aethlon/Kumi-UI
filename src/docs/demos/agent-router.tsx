import { AgentRouter } from "@/components/ui/agent-router"

export default function AgentRouterDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <AgentRouter
        request="Investigate the RELAY-0420 latency spike and patch the retry storm in checkout."
        agents={[
          { name: "Orchestrator", role: "Plans and delegates", confidence: 0.42 },
          { name: "Researcher", role: "Reads traces and the runbook", confidence: 0.88, chosen: true },
          { name: "Coder", role: "Writes the patch", confidence: 0.76 },
          { name: "Reviewer", role: "Checks the diff", confidence: 0.35 },
        ]}
      />
      <AgentRouter
        title="Low-confidence route"
        request="Refund the duplicate charge on invoice INV-88 from run #A013F?"
        agents={[
          { name: "Researcher", role: "Reads traces and the runbook", confidence: 0.38 },
          { name: "Coder", role: "Writes the patch", confidence: 0.29 },
          { name: "Reviewer", role: "Checks the diff", confidence: 0.31 },
        ]}
      />
    </div>
  )
}
