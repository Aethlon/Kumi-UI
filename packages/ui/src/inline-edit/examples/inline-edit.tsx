import * as React from "react"

import { InlineEdit } from "@kumi/ui/inline-edit"

function InlineEditExample() {
  const [title, setTitle] = React.useState("Launch checklist")
  const [owner, setOwner] = React.useState("")
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <InlineEdit label="Title" value={title} onSave={setTitle} />
      <InlineEdit label="Owner" value={owner} placeholder="Assign an owner" onSave={setOwner} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"title=" + (title || "—") + " · owner=" + (owner || "—")}
      </p>
    </div>
  )
}

export { InlineEditExample }
export default InlineEditExample
