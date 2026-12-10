import * as React from "react"

import { TagEditor } from "@kumi/ui/tag-editor"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

export default function TagEditorDemo() {
  const [tags, setTags] = React.useState<string[]>(["telemetry", "review"])
  const [disabled, setDisabled] = React.useState(false)
  return (
    <div className="grid w-full max-w-md gap-3">
      <TagEditor
        label="Release tags"
        value={tags}
        onValueChange={setTags}
        disabled={disabled}
        maxTags={6}
        suggestions={["runtime", "ui", "hotfix"]}
        placeholder="Type a tag, press Enter"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable editor" : "Disable editor"}
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Saved
          <Badge variant="secondary" className="font-dotmatrix">
            {tags.join(", ") || "none"}
          </Badge>
        </span>
      </div>
    </div>
  )
}
