import { TableArtifact } from "@/components/ui/table-artifact"

export default function TableArtifactDemo() {
  return (
    <TableArtifact
      title="Run cost by relay"
      version="V2"
      columns={[
        { key: "relay", label: "Relay" },
        { key: "runs", label: "Runs" },
        { key: "cost", label: "Cost" },
      ]}
      rows={[
        { relay: "relay-07", runs: 128, cost: "$12.40" },
        { relay: "relay-12", runs: 94, cost: "$9.10" },
        { relay: "relay-03", runs: 61, cost: "$5.85" },
      ]}
    />
  )
}
