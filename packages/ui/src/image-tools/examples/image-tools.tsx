import { useState } from "react"

import { ImageTools, type ImageToolsAdjustments } from "@kumi/ui/image-tools"
import { Button } from "@kumi/ui/button"
import { useDemoValues } from "@kumi/ui/playground"

function candidatePlate(c1: string, c2: string, sun: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="960" height="540" fill="url(#g)"/><circle cx="660" cy="145" r="80" fill="${sun}" opacity=".88"/><path d="M0 375 L290 250 L540 355 L780 215 L960 325 L960 540 L0 540 Z" fill="#141416"/><path d="M0 445 L410 350 L730 430 L960 375 L960 540 L0 540 Z" fill="#09090b"/></svg>`,
  )}`
}

const SEEDS = [
  { src: candidatePlate("#0f172a", "#3b82f6", "#fbbf24"), alt: "Generated frame to adjust, first candidate" },
  { src: candidatePlate("#1e1b4b", "#10b981", "#fb7185"), alt: "Generated frame to adjust, second candidate" },
]

type Values = { showReadout: boolean }

export default function ImageToolsDemo() {
  const v = useDemoValues<Values>("image-tools")
  const [seedIndex, setSeedIndex] = useState(0)
  const [current, setCurrent] = useState<ImageToolsAdjustments | null>(null)
  const image = SEEDS[seedIndex] ?? SEEDS[0]

  return (
    <div className="grid w-full max-w-2xl min-w-0 gap-3">
      {image ? (
        <ImageTools
          src={image.src}
          alt={image.alt}
          showReadout={v.showReadout}
          onAdjustmentsChange={(adjustments) => setCurrent(adjustments)}
        />
      ) : null}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSeedIndex((value) => (value + 1) % SEEDS.length)}
        >
          Next candidate
        </Button>
        {current ? (
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            BRIGHTNESS {current.brightness}% · BLUR {current.blur}px
          </span>
        ) : null}
      </div>
    </div>
  )
}
