import { useState } from "react"

import { Artboard } from "@kumi/ui/artboard"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  size: "default" | "sm"
  rulers: boolean
  disabled: boolean
}

export default function ArtboardDemo() {
  const v = useDemoValues<Values>("artboard")
  const [zoom, setZoom] = useState(100)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <Artboard
        title="Frame 01 — Harbour dawn"
        dimensions="1920 × 1080"
        size={v.size}
        rulers={v.rulers}
        disabled={v.disabled}
        zoom={zoom}
        onZoomChange={setZoom}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-accent">
          <span className="absolute top-[14%] right-[16%] size-[16%] rounded-full bg-rx-amber/75" />
          <span className="absolute top-[24%] left-[12%] size-[10%] rounded-full bg-rx-sky/50" />
          <span className="absolute bottom-0 left-[-8%] h-[44%] w-[68%] rounded-t-full bg-muted" />
          <span className="absolute right-[-5%] bottom-0 h-[32%] w-[54%] rounded-t-full bg-card" />
        </div>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-normal text-muted-foreground">
          Harbour dawn — key frame
        </span>
      </Artboard>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        ZOOM {zoom}% · {v.rulers ? "RULERS ON" : "RULERS HIDDEN"}
      </p>
    </div>
  )
}
