import { useState } from "react"

import { Artboard } from "@kumi/ui/artboard"

export default function ArtboardDemo() {
  const [zoom, setZoom] = useState(100)

  return (
    <div className="w-full min-w-0">
      <Artboard title="Frame 01 — Harbour dawn" zoom={zoom} onZoomChange={setZoom}>
        <div aria-hidden="true" className="absolute inset-0 bg-accent">
          <span className="absolute top-[14%] right-[16%] size-[16%] rounded-full bg-rx-amber/70" />
          <span className="absolute bottom-0 left-[-8%] h-[44%] w-[68%] rounded-t-full bg-muted" />
          <span className="absolute right-[-5%] bottom-0 h-[32%] w-[54%] rounded-t-full bg-card" />
        </div>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-normal text-muted-foreground">
          Harbour dawn — key frame
        </span>
      </Artboard>
    </div>
  )
}
