import * as React from "react"

import { EditableText } from "@kumi/ui/editable-text"

function EditableTextExample() {
  const [headline, setHeadline] = React.useState("Notes from the release review")
  const [notes, setNotes] = React.useState("Ship the matte surface pass, then re-run the a11y sweep.")
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <EditableText value={headline} onSave={setHeadline} ariaLabel="Edit headline" />
      <EditableText value={notes} multiline onSave={setNotes} ariaLabel="Edit notes" />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"headline=" + (headline || "—") + " · notes_chars=" + notes.length}
      </p>
    </div>
  )
}

export { EditableTextExample }
export default EditableTextExample
