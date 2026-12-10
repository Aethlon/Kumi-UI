import * as React from "react"

import { HighlightPicker } from "@kumi/ui/highlight-picker"
import { Badge } from "@kumi/ui/badge"

export default function HighlightPickerDemo() {
  const [mark, setMark] = React.useState("sky")
  return (
    <div className="grid w-full max-w-md gap-3">
      <HighlightPicker
        label="Clause highlight"
        value={mark}
        onValueChange={setMark}
        text="The run finished, but the cited clause still needs a second look."
        highlightText="cited clause"
      />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Mark <Badge variant="secondary" className="font-dotmatrix">{mark || "none"}</Badge>
      </p>
    </div>
  )
}
