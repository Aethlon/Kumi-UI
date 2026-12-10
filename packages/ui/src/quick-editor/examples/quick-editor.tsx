import * as React from "react"

import { QuickEditor } from "@kumi/ui/quick-editor"

export function QuickEditorExample() {
  const [title, setTitle] = React.useState("Weekly digest — draft 3")
  const [log, setLog] = React.useState("Rename inline, then Save or press Enter.")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <QuickEditor
        label="Title"
        value={title}
        onChange={setTitle}
        onSave={(value) => {
          setTitle(value)
          setLog(`Saved “${value}”.`)
        }}
        onCancel={() => setLog("Edit cancelled — value kept.")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {log}
      </p>
    </div>
  )
}

export default QuickEditorExample
