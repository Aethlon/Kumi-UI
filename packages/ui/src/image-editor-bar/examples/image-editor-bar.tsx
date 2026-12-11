import * as React from "react"

import { ImageEditorBar } from "@kumi/ui/image-editor-bar"
import { Badge } from "@kumi/ui/badge"

const TOGGLE_ORDER = ["crop", "brightness", "contrast", "saturation", "blur", null] as const

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ImageEditorBarDemo() {
  const [activeTool, setActiveTool] = React.useState<string | null>("crop")
  const [lastAction, setLastAction] = React.useState("—")
  const [applied, setApplied] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % TOGGLE_ORDER.length
      setActiveTool(TOGGLE_ORDER[stepRef.current] ?? null)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="grid w-full max-w-2xl min-w-0 gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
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
          <span className="inline-flex items-center gap-1.5 text-xs font-normal text-foreground">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
            Edits applied
          </span>
        ) : null}
      </div>
    </div>
  )
}
