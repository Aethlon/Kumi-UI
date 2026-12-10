import { TabList } from "@kumi/ui/tab-list"

export default function TabListExample() {
  return (
    <div className="w-full max-w-md">
      <TabList
        defaultValue="overview"
        items={[
          { id: "overview", label: "Overview" },
          { id: "telemetry", label: "Telemetry" },
          { id: "logs", label: "Logs" },
          { id: "archived", label: "Archived", disabled: true },
        ]}
        panels={[
          {
            id: "overview",
            content: (
              <div className="rounded-lg border border-border/35 bg-card p-3">
                <p className="font-normal text-muted-foreground">
                  System overview with live aggregate state.
                </p>
                <p className="mt-2 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  NODES / 12 - RELAYS / 4
                </p>
              </div>
            ),
          },
          {
            id: "telemetry",
            content: (
              <div className="rounded-lg border border-border/35 bg-card p-3">
                <p className="font-normal text-muted-foreground">
                  Streaming values from active relay channels.
                </p>
                <p className="mt-2 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  UPLINK / 99.2% - JITTER / 0.4MS
                </p>
              </div>
            ),
          },
          {
            id: "logs",
            content: (
              <div className="rounded-lg border border-border/35 bg-card p-3">
                <p className="font-normal text-muted-foreground">
                  Last operator events across the workspace.
                </p>
                <p className="mt-2 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  LAST EVENT / 08:41:32
                </p>
              </div>
            ),
          },
        ]}
      />
    </div>
  )
}

export { TabListExample }
