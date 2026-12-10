import * as React from "react"

import { EditedMessage } from "@kumi/ui/edited-message"

export default function EditedMessageExample() {
  const [note, setNote] = React.useState("")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <EditedMessage sender="Mira" time="09:12" avatarLabel="MI"
        history={[{ text: "Ship the draft at noon.", time: "09:02" }, { text: "Ship something at noon.", time: "09:00" }]}
        onShowHistoryChange={(open) => setNote(open ? "History open" : "History closed")}>
        Ship the final draft at noon.
      </EditedMessage>
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">{note || "press view history"}</span>
    </div>
  )
}
