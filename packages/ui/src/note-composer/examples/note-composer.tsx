import * as React from "react"

import { NoteComposer, type NoteComposerPayload } from "@kumi/ui/note-composer"

export default function NoteComposerExample() {
  const [notes, setNotes] = React.useState<NoteComposerPayload[]>([])
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <NoteComposer onSubmit={(note) => setNotes((c) => [...c, note])} />
      {notes.length ? (
        <ul className="flex flex-col gap-1" aria-label="Saved notes">
          {notes.map((note, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              [{note.visibility}] {note.text}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
