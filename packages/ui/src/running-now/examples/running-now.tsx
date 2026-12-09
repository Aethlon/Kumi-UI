import { RunningNow } from "@kumi/ui/running-now"

export default function RunningNowDemo() {
  return (
    <RunningNow
      tasks={[
        { id: "r1", agent: "Patcher", step: "Waiting on prod migration approval", doneSteps: 3, totalSteps: 4, waitingOnUser: true },
        { id: "r2", agent: "Scout", step: "Indexing 124 eu-west span files", doneSteps: 2, totalSteps: 5 },
        { id: "r3", agent: "Auditor", step: "Scanning PR #418 CSP headers", doneSteps: 1, totalSteps: 3, paused: true },
      ]}
    />
  )
}
