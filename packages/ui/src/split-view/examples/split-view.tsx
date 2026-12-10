import { useState } from "react"

import { SplitView } from "@kumi/ui/split-view"
import { Button } from "@kumi/ui/button"

export default function SplitViewExample() {
  const [ratio, setRatio] = useState(50)
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal")
  const [disabled, setDisabled] = useState(false)

  return (
    <div className="grid w-full gap-3 p-1">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant={orientation === "horizontal" ? "default" : "outline"} aria-pressed={orientation === "horizontal"} onClick={() => setOrientation("horizontal")}>
          Side by side
        </Button>
        <Button size="sm" variant={orientation === "vertical" ? "default" : "outline"} aria-pressed={orientation === "vertical"} onClick={() => setOrientation("vertical")}>
          Stacked
        </Button>
        {[25, 50, 75].map((preset) => (
          <Button key={preset} size="sm" variant="ghost" aria-pressed={ratio === preset} onClick={() => setRatio(preset)}>
            {preset}%
          </Button>
        ))}
        <Button size="sm" variant="ghost" aria-pressed={disabled} onClick={() => setDisabled((value) => !value)}>
          Locked: {disabled ? "on" : "off"}
        </Button>
      </div>
      <SplitView
        orientation={orientation}
        ratio={ratio}
        onRatioChange={setRatio}
        disabled={disabled}
        separatorLabel="Resize preview panes"
        className="h-64 rounded-lg border border-border/35"
        first={
          <div className="grid h-full gap-2 bg-card p-4">
            <p className="text-sm font-normal text-foreground">First pane</p>
            <p className="text-sm font-normal text-muted-foreground">Conversation list, file tree, or queue.</p>
            <p className="font-dotmatrix text-xs text-muted-foreground">DRAG OR USE ARROW KEYS</p>
          </div>
        }
        second={
          <div className="grid h-full gap-2 bg-muted/40 p-4">
            <p className="text-sm font-normal text-foreground">Second pane</p>
            <p className="text-sm font-normal text-muted-foreground">Detail, preview, or inspector content.</p>
            <p className="font-dotmatrix text-xs text-muted-foreground">SHARES THE REMAINING SPACE</p>
          </div>
        }
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        FIRST PANE: {Math.round(ratio)}% - {orientation.toUpperCase()}
      </p>
    </div>
  )
}
