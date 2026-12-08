import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kumi/ui/tabs"
import { useDemoValues } from "@kumi/ui/playground"

type TabsValues = { variant: "default" | "line" }

export default function TabsDemo() {
  const v = useDemoValues<TabsValues>("tabs")

  return (
    <Tabs defaultValue="overview" className="max-w-md">
      <TabsList variant={v.variant}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="telemetry">Telemetry</TabsTrigger>
        <TabsTrigger value="logs">Logs</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="mt-5">
        <p className="font-normal text-sm text-muted-foreground">
          System overview with live aggregate state.
        </p>
        <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
          NODES / 12 — RELAYS / 4
        </p>
      </TabsContent>
      <TabsContent value="telemetry" className="mt-5">
        <p className="font-normal text-sm text-muted-foreground">
          Streaming values from active relay channels.
        </p>
        <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
          UPLINK / 99.2% — JITTER / 0.4MS
        </p>
      </TabsContent>
      <TabsContent value="logs" className="mt-5">
        <p className="font-normal text-sm text-muted-foreground">
          Recent operator and system events.
        </p>
        <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
          LAST EVENT / 08:41:32
        </p>
      </TabsContent>
    </Tabs>
  )
}
