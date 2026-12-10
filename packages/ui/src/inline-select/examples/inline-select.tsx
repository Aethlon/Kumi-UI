import * as React from "react"

import { InlineSelect } from "@kumi/ui/inline-select"

function InlineSelectExample() {
  const [priority, setPriority] = React.useState("normal")
  const [status, setStatus] = React.useState("in-progress")
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <InlineSelect
        label="Priority"
        value={priority}
        options={[
          { value: "low", label: "Low" },
          { value: "normal", label: "Normal" },
          { value: "high", label: "High" },
        ]}
        onSave={setPriority}
      />
      <InlineSelect
        label="Status"
        value={status}
        options={["queued", "in-progress", "review", "done"]}
        onSave={setStatus}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"priority=" + (priority || "—") + " · status=" + (status || "—")}
      </p>
    </div>
  )
}

export { InlineSelectExample }
export default InlineSelectExample
