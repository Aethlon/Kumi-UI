import { EventLog } from "@kumi/ui/event-log"

export default function EventLogDemo() {
  return (
    <EventLog
      title="api events"
      entries={[
        { id: "e1", time: "08:42:11", level: "info", source: "billing", message: "invoice.paid inv_1042 settled" },
        { id: "e2", time: "08:41:52", level: "error", source: "api", message: "POST /v1/webhooks returned 500" },
        { id: "e3", time: "08:41:03", level: "warning", source: "api", message: "p95 latency above 800ms budget" },
        { id: "e4", time: "08:40:27", level: "debug", source: "runtime", message: "queue depth 12, workers 4" },
        { id: "e5", time: "08:39:58", level: "info", source: "ci", message: "deploy kumi-web@1.4.2 finished" },
      ]}
    />
  )
}
