import { NetworkGraph, type NetworkEdge, type NetworkNode } from "@kumi/ui/network-graph"

const nodes: NetworkNode[] = [
  { id: "web", label: "Web app", x: 14, y: 16, group: "Edge", tone: "sky" },
  { id: "mobile", label: "Mobile", x: 14, y: 46, group: "Edge", tone: "sky" },
  { id: "api", label: "API gateway", x: 42, y: 30, group: "Edge", tone: "brand" },
  { id: "auth", label: "Auth", x: 68, y: 14, group: "Core", tone: "emerald" },
  { id: "billing", label: "Billing", x: 68, y: 48, group: "Core", tone: "amber" },
  { id: "db", label: "Postgres", x: 88, y: 24, group: "Data", tone: "violet" },
  { id: "cache", label: "Cache", x: 86, y: 48, group: "Data", tone: "cyan" },
]

const edges: NetworkEdge[] = [
  { source: "web", target: "api", label: "HTTPS" },
  { source: "mobile", target: "api" },
  { source: "api", target: "auth", label: "JWT" },
  { source: "api", target: "billing" },
  { source: "auth", target: "db" },
  { source: "billing", target: "db" },
  { source: "api", target: "cache", label: "reads" },
]

export default function NetworkGraphDemo() {
  return (
    <div className="w-full max-w-2xl">
      <NetworkGraph nodes={nodes} edges={edges} defaultSelectedId="api" />
    </div>
  )
}
