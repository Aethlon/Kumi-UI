import * as React from "react"

import { DelegationPanel } from "@kumi/ui/delegation-panel"

export default function DelegationPanelDemo() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>(undefined)

  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      <DelegationPanel
        title="Delegated work"
        from="Atlas"
        onSelectTask={setSelectedId}
        tasks={[
          { id: "d1", title: "Migrate checkout files", assignee: "scout", status: "running", progress: 60 },
          { id: "d2", title: "Audit retry token limits", assignee: "relay", status: "queued" },
          { id: "d3", title: "Rotate API keys", assignee: "scout", status: "done" },
          { id: "d4", title: "Backfill search index", assignee: "relay", status: "blocked" },
        ]}
      />
      <p className="px-1 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {selectedId ? `selected: ${selectedId}` : "no selection"}
      </p>
    </div>
  )
}
