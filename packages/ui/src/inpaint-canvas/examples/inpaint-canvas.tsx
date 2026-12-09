import { useState } from "react"

import { BrushTools } from "@kumi/ui/brush-tools"
import { InpaintCanvas } from "@kumi/ui/inpaint-canvas"

export default function InpaintCanvasDemo() {
  const [size, setSize] = useState(44)
  const [hardness, setHardness] = useState(80)
  const [eraser, setEraser] = useState(false)
  const [status, setStatus] = useState("Paint a mask over the sky to regenerate it")

  return (
    <div className="grid w-full min-w-0 gap-3">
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
        hint="Paint over the sky, then apply the mask"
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
