import { AgentLedger } from "@/components/ui/agent-ledger"

export default function AgentLedgerDemo() {
  return (
    <AgentLedger
      title="Run #A013F · RELAY-0420"
      entries={[
        { id: "1", action: "Created", target: "checkout/retry-backoff.ts", time: "08:43:11" },
        { id: "2", action: "Edited", target: "checkout/retry.ts", time: "08:43:40" },
        { id: "3", action: "Edited", target: "runbook-0420.md", time: "08:44:02", undone: true },
        { id: "4", action: "Renamed", target: "telemetry/export.csv → export-0420.csv", time: "08:44:31" },
        { id: "5", action: "Deleted", target: "checkout/retry-legacy.ts", time: "08:45:05" },
      ]}
    />
  )
}
