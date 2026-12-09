import { DelegateBoard } from "@kumi/ui/delegate-board"

export default function DelegateBoardDemo() {
  return (
    <DelegateBoard
      agents={[
        { id: "atlas", name: "Atlas", busyMinutes: 6 },
        { id: "scout", name: "Scout", busyMinutes: 14 },
        { id: "relay", name: "Relay", busyMinutes: 2 },
      ]}
      tasks={[
        { id: "t1", title: "Verify eu-west canary metrics", estimateMinutes: 4 },
        { id: "t2", title: "Audit retry token bucket limits", estimateMinutes: 7 },
        { id: "t3", title: "Generate release summary notes", estimateMinutes: 3 },
      ]}
    />
  )
}
