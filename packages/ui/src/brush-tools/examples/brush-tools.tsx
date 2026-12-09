import { useState } from "react"

import { BrushTools } from "@kumi/ui/brush-tools"

type ToolState = { size: number; hardness: number; eraser: boolean }

export default function BrushToolsDemo() {
  const [current, setCurrent] = useState<ToolState>({ size: 44, hardness: 80, eraser: false })
  const [past, setPast] = useState<ToolState[]>([])
  const [future, setFuture] = useState<ToolState[]>([])

  function apply(next: ToolState) {
    setPast((stack) => [...stack, current])
    setFuture([])
    setCurrent(next)
  }

  function undo() {
    const previous = past[past.length - 1]
    if (!previous) return
    setPast((stack) => stack.slice(0, -1))
    setFuture((stack) => [current, ...stack])
    setCurrent(previous)
  }

  function redo() {
    const next = future[0]
    if (!next) return
    setFuture((stack) => stack.slice(1))
    setPast((stack) => [...stack, current])
    setCurrent(next)
  }

  return (
    <div className="w-full min-w-0">
      <BrushTools
        brushSize={current.size}
        hardness={current.hardness}
        eraser={current.eraser}
        onChange={apply}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        onUndo={undo}
        onRedo={redo}
      />
      <p aria-live="polite" className="mt-3 font-dotmatrix text-xs text-muted-foreground">
        HISTORY {past.length} UNDO · {future.length} REDO
      </p>
    </div>
  )
}
