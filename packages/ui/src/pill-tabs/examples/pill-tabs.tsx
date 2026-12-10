import { PillTabs, PillTabsContent, PillTabsList, PillTabsTrigger } from "@kumi/ui/pill-tabs"

const VIEWS = {
  overview: {
    body: "System overview with live aggregate state across relays.",
    meta: "NODES / 12 — RELAYS / 4",
  },
  telemetry: {
    body: "Streaming values from active relay channels.",
    meta: "UPLINK / 99.2% — JITTER / 0.4MS",
  },
  logs: {
    body: "Recent operator and system events.",
    meta: "LAST EVENT / 08:41:32",
  },
} as const

export default function PillTabsDemo() {
  return (
    <PillTabs defaultValue="overview" className="max-w-md">
      <PillTabsList>
        <PillTabsTrigger value="overview">Overview</PillTabsTrigger>
        <PillTabsTrigger value="telemetry">Telemetry</PillTabsTrigger>
        <PillTabsTrigger value="logs">Logs</PillTabsTrigger>
      </PillTabsList>
      {Object.entries(VIEWS).map(([value, view]) => (
        <PillTabsContent key={value} value={value} className="mt-5">
          <p className="text-sm font-normal text-muted-foreground">{view.body}</p>
          <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{view.meta}</p>
        </PillTabsContent>
      ))}
      <div className="mt-6">
        <PillTabsList size="sm" aria-label="Status filter">
          <PillTabsTrigger size="sm" value="overview">
            All
          </PillTabsTrigger>
          <PillTabsTrigger size="sm" value="telemetry">
            Active
          </PillTabsTrigger>
          <PillTabsTrigger size="sm" value="logs" disabled>
            Archived
          </PillTabsTrigger>
        </PillTabsList>
      </div>
    </PillTabs>
  )
}
