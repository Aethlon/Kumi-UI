import { AgentOrgChart } from "@/components/ui/agent-org-chart"

export default function AgentOrgChartDemo() {
  return (
    <AgentOrgChart
      nodes={[
        { id: "maya", name: "Maya Chen", kind: "person" },
        { id: "atlas", name: "Atlas", kind: "agent", reportsTo: "maya" },
        { id: "scout", name: "Scout", kind: "agent", reportsTo: "atlas" },
        { id: "relay", name: "Relay", kind: "agent", reportsTo: "atlas" },
        { id: "priya", name: "Priya Nair", kind: "person", reportsTo: "atlas" },
      ]}
      escalation={{
        from: "relay",
        to: "maya",
        reason: "Broke the heartbeat test twice in one run",
      }}
    />
  )
}
