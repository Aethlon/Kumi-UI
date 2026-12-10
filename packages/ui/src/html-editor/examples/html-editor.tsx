import * as React from "react"

import { HtmlEditor } from "@kumi/ui/html-editor"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

const STARTER = "<section>\n  <h2>Release note</h2>\n  <p>Ship the summary first.</p>\n</section>"

export default function HtmlEditorDemo() {
  const [html, setHtml] = React.useState(STARTER)
  const [disabled, setDisabled] = React.useState(false)
  return (
    <div className="grid w-full max-w-lg gap-3">
      <HtmlEditor label="Announcement HTML" value={html} onValueChange={setHtml} disabled={disabled} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable editor" : "Disable editor"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setHtml(STARTER)}>
          Reset markup
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Length
          <Badge variant="secondary" className="font-dotmatrix">
            {html.length}
          </Badge>
        </span>
      </div>
    </div>
  )
}
