import { useState } from "react"

import { ImageTools, type ImageToolsAdjustments } from "@kumi/ui/image-tools"
import { Button } from "@kumi/ui/button"
import { Switch } from "@kumi/ui/switch"

const SEEDS = [
  { src: "https://picsum.photos/seed/kumi-tools-a/960/540", alt: "Generated frame to adjust, first candidate" },
  { src: "https://picsum.photos/seed/kumi-tools-b/960/540", alt: "Generated frame to adjust, second candidate" },
]

export default function ImageToolsDemo() {
  const [seedIndex, setSeedIndex] = useState(0)
  const [showReadout, setShowReadout] = useState(true)
  const [current, setCurrent] = useState<ImageToolsAdjustments | null>(null)
  const image = SEEDS[seedIndex] ?? SEEDS[0]

  return (
    <div className="grid w-full max-w-2xl min-w-0 gap-3">
      {image ? (
        <ImageTools
          src={image.src}
          alt={image.alt}
          showReadout={showReadout}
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
        <label className="inline-flex items-center gap-2 text-sm font-normal text-foreground">
          <Switch checked={showReadout} onCheckedChange={setShowReadout} aria-label="Show filter readout" />
          Readout
        </label>
        {current ? (
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            BRIGHTNESS {current.brightness}% · BLUR {current.blur}px
          </span>
        ) : null}
      </div>
    </div>
  )
}
