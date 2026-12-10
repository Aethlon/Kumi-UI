import * as React from "react"

import { SnippetPicker } from "@kumi/ui/snippet-picker"

export function SnippetPickerExample() {
  const [selectedId, setSelectedId] = React.useState("fetch")
  const [draft, setDraft] = React.useState("")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <SnippetPicker
        label="Insert a snippet"
        value={selectedId}
        onValueChange={setSelectedId}
        draftValue={draft}
        onDraftValueChange={setDraft}
      />
      <SnippetPicker label="Disabled" disabled />
    </div>
  )
}

export default SnippetPickerExample
