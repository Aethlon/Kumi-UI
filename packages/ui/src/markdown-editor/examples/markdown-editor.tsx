import * as React from "react"

import { MarkdownEditor } from "@kumi/ui/markdown-editor"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

const STARTER = "# Release notes\n\nShip the **summary** first, then the details."

export default function MarkdownEditorDemo() {
  const [text, setText] = React.useState(STARTER)
  const [disabled, setDisabled] = React.useState(false)
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length
  return (
    <div className="grid w-full max-w-lg gap-3">
      <MarkdownEditor label="Release notes" value={text} onValueChange={setText} disabled={disabled} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable editor" : "Disable editor"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setText(STARTER)}>
          Reset text
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Words
          <Badge variant="secondary" className="font-dotmatrix">
            {words}
          </Badge>
        </span>
      </div>
    </div>
  )
}
