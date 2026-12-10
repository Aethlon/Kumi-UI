import { MonitorList } from "@kumi/ui/monitor-list"

export function MonitorListExample() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <MonitorList />
      <MonitorList
        title="Stores"
        monitors={[
          { id: "pg", name: "Primary Postgres", target: "db.example.com:5432", status: "up", uptime: 99.99, lastChecked: "08:42" },
          { id: "redis", name: "Cache cluster", target: "cache.example.com", status: "up", uptime: 100, lastChecked: "08:42" },
        ]}
      />
    </div>
  )
}

export default MonitorListExample
