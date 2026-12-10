import { HealthPanel } from "@kumi/ui/health-panel"

export function HealthPanelExample() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <HealthPanel
        services={[
          { id: "api", name: "API", status: "healthy", latencyMs: 42, uptime: "99.98%" },
          { id: "checkout", name: "Checkout", status: "healthy", latencyMs: 88, uptime: "99.95%" },
          { id: "db", name: "Database", status: "degraded", latencyMs: 187, uptime: "99.90%" },
          { id: "queue", name: "Queue", status: "healthy", latencyMs: 9, uptime: "100%" },
          { id: "search", name: "Search", status: "maintenance", latencyMs: 12 },
          { id: "billing", name: "Billing", status: "healthy", latencyMs: 64, uptime: "99.99%" },
        ]}
      />
    </div>
  )
}
