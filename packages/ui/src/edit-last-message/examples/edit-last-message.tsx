import * as React from "react"

import { EditLastMessage } from "@kumi/ui/edit-last-message"

export function EditLastMessageExample() {
  const [saved, setSaved] = React.useState("Deploy at noon unless the queue is still red.")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <EditLastMessage message={saved} onSave={setSaved} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        current="{saved}"
      </p>
    </div>
  )
}

export default EditLastMessageExample
