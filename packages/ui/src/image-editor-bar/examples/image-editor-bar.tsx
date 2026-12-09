import { useState } from "react"

import { ImageEditorBar } from "@kumi/ui/image-editor-bar"
import { Badge } from "@kumi/ui/badge"

export default function ImageEditorBarDemo() {
  const [activeTool, setActiveTool] = useState<string | null>("crop")
  const [lastAction, setLastAction] = useState("—")
  const [applied, setApplied] = useState(false)

  return (
    <div className="grid w-full max-w-2xl min-w-0 gap-3">
      <ImageEditorBar
        activeTool={activeTool}
        onActiveToolChange={(toolId) => {
          setActiveTool(toolId)
          setApplied(false)
        }}
        onToolAction={(toolId) => {
          setLastAction(toolId.toUpperCase())
          setApplied(false)
        }}
        onReset={() => {
          setActiveTool(null)
          setLastAction("RESET")
          setApplied(false)
        }}
        onApply={() => setApplied(true)}
      />
      <div className="flex flex-wrap items-center gap-2 px-0.5">
        <Badge variant="outline" className="font-dotmatrix">
          TOOL {activeTool ? activeTool.toUpperCase() : "NONE"}
        </Badge>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          LAST ACTION {lastAction}
        </span>
        {applied ? (
          <span className="text-xs font-normal text-foreground">Edits applied</span>
        ) : null}
      </div>
    </div>
  )
}
