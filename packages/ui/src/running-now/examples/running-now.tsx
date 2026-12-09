import { RunningNow } from "@kumi/ui/running-now"

export default function RunningNowDemo() {
  return (
    <RunningNow
      tasks={[
        { id: "r1", agent: "Patcher", step: "Waiting on prod migration", waitingOnUser: true },
        { id: "r2", agent: "Scout", step: "Indexing 124 telemetry logs" },
        { id: "r3", agent: "Auditor", step: "Scanning PR #418 permissions", paused: true },
      ]}
    />
  )
}
