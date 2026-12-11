import * as React from "react"

import { BrushTools } from "@kumi/ui/brush-tools"
import { InpaintCanvas } from "@kumi/ui/inpaint-canvas"

const TOOL_PRESETS = [
  { size: 44, hardness: 80, eraser: false, label: "BRUSH 44 · HARDNESS 80" },
  { size: 24, hardness: 55, eraser: false, label: "BRUSH 24 · HARDNESS 55" },
  { size: 36, hardness: 80, eraser: true, label: "ERASER 36 · HARDNESS 80" },
] as const

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function InpaintCanvasDemo() {
  const [size, setSize] = React.useState(44)
  const [hardness, setHardness] = React.useState(80)
  const [eraser, setEraser] = React.useState(false)
  const [status, setStatus] = React.useState("Paint a mask over the sky to regenerate it")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % TOOL_PRESETS.length
      const preset = TOOL_PRESETS[stepRef.current]
      if (preset) {
        setSize(preset.size)
        setHardness(preset.hardness)
        setEraser(preset.eraser)
      }
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="grid w-full min-w-0 gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <BrushTools
        brushSize={size}
        hardness={hardness}
        eraser={eraser}
        onBrushSizeChange={setSize}
        onHardnessChange={setHardness}
        onEraserChange={setEraser}
      />
      <InpaintCanvas
        title="Retouch — harbour sky"
        hint="Paint over the sky, then apply the mask — or focus the canvas and use the arrow keys"
        brushSize={size}
        hardness={hardness}
        eraser={eraser}
        onApply={(strokes) => setStatus(`Mask applied · ${strokes.length} strokes sealed`)}
        onClear={() => setStatus("Mask cleared — paint a new area")}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-accent">
          <span className="absolute top-[12%] right-[14%] size-[13%] rounded-full bg-rx-amber/70" />
          <span className="absolute bottom-0 left-[-10%] h-[46%] w-[70%] rounded-t-full bg-muted" />
          <span className="absolute right-[-6%] bottom-0 h-[34%] w-[56%] rounded-t-full bg-card" />
          <span className="absolute inset-x-0 bottom-[16%] h-px bg-border/60" />
        </div>
      </InpaintCanvas>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {status.toUpperCase()}
      </p>
    </div>
  )
}
