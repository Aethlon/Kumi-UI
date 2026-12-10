import * as React from "react"

import { MentionPicker } from "@kumi/ui/mention-picker"
import { Badge } from "@kumi/ui/badge"

const PEOPLE = [
  { id: "aria", label: "aria", detail: "Design systems" },
  { id: "kenji", label: "kenji", detail: "Runtime" },
  { id: "mara", label: "mara", detail: "Data" },
  { id: "agent-7", label: "agent-7", detail: "Telemetry agent" },
]

export default function MentionPickerDemo() {
  const [text, setText] = React.useState("Loop in @ar for review")
  const [picked, setPicked] = React.useState<string>("—")
  return (
    <div className="grid w-full max-w-md gap-3">
      <MentionPicker label="Message" options={PEOPLE} value={text} onValueChange={setText} onMentionSelect={(m) => setPicked(m.label)} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Last pick <Badge variant="secondary" className="font-dotmatrix">@{picked}</Badge>
      </p>
    </div>
  )
}
