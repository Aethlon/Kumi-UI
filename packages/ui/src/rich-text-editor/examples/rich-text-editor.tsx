import * as React from "react"

import { RichTextEditor } from "@kumi/ui/rich-text-editor"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

const STARTER = "<p>Welcome aboard. <strong>Read the notes</strong> before the kickoff.</p>"

export default function RichTextEditorDemo() {
  const [text, setText] = React.useState(STARTER)
  const [disabled, setDisabled] = React.useState(false)
  return (
    <div className="grid w-full max-w-lg gap-3">
      <RichTextEditor label="Welcome note" value={text} onValueChange={setText} disabled={disabled} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable editor" : "Disable editor"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setText(STARTER)}>
          Reset text
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Chars
          <Badge variant="secondary" className="font-dotmatrix">
            {text.length}
          </Badge>
        </span>
      </div>
    </div>
  )
}
