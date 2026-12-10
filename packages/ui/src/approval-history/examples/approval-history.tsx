import * as React from "react"

import { ApprovalHistory } from "@kumi/ui/approval-history"

export default function ApprovalHistoryDemo() {
  const [log, setLog] = React.useState("Select a decision to inspect it.")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <ApprovalHistory
        subtitle="Every gate on this run, newest first"
        onSelect={(d) => setLog(`Selected: ${d.title} — ${d.decision} by ${d.actor} at ${d.time}.`)}
        decisions={[
          { id: "d1", title: "Deploy RELAY-0420", decision: "approved", actor: "Maya Chen", time: "09:14", detail: "Production restart queued for 09:30." },
          { id: "d2", title: "Write settings.json", decision: "denied", actor: "Jonas Park", time: "08:57", detail: "Denied — secret rotation still pending." },
          { id: "d3", title: "Purge stale branches", decision: "expired", actor: "System", time: "08:40", detail: "No response within the 15 minute window." },
          { id: "d4", title: "Publish release notes", decision: "pending", actor: "Priya Nair", time: "09:31", detail: "Waiting on the final changelog entry." },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
