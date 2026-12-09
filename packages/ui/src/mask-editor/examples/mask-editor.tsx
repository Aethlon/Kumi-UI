import { useEffect, useState } from "react"

import { MaskEditor, type MaskViewMode } from "@kumi/ui/mask-editor"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  mode: MaskViewMode
  inverted: boolean
}

export default function MaskEditorDemo() {
  const v = useDemoValues<Values>("mask-editor")
  const [mode, setMode] = useState<MaskViewMode>(v.mode)
  const [opacity, setOpacity] = useState(65)
  const [inverted, setInverted] = useState(v.inverted)

  useEffect(() => setMode(v.mode), [v.mode])
  useEffect(() => setInverted(v.inverted), [v.inverted])

  return (
    <div className="w-full min-w-0">
      <MaskEditor
        title="Subject mask"
        mode={mode}
        opacity={opacity}
        inverted={inverted}
        coverage={inverted ? 66 : 34}
        onModeChange={setMode}
        onOpacityChange={setOpacity}
        onInvertedChange={setInverted}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-muted">
          <span className="absolute top-[14%] left-[38%] size-[24%] rounded-full bg-accent" />
          <span className="absolute top-[38%] left-[26%] h-[52%] w-[48%] rounded-t-full bg-accent" />
          <span className="absolute right-[8%] bottom-[12%] size-[16%] rounded-full bg-rx-amber/60" />
          <span className="absolute inset-x-0 bottom-[10%] h-px bg-border/70" />
        </div>
      </MaskEditor>
    </div>
  )
}
