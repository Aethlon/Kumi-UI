import { useState } from "react"

import { ImageCompare } from "@kumi/ui/image-compare"
import { Button } from "@kumi/ui/button"
import { Switch } from "@kumi/ui/switch"

const SRC = "https://picsum.photos/seed/kumi-compare/960/540"

export default function ImageCompareDemo() {
  const [position, setPosition] = useState(50)
  const [showLabels, setShowLabels] = useState(true)

  return (
    <div className="grid w-full max-w-xl min-w-0 gap-3">
      <ImageCompare
        before={{
          src: SRC,
          alt: "Original generated frame before colour pass",
          label: "Original",
          filter: "grayscale(0.85) brightness(0.9)",
        }}
        after={{
          src: SRC,
          alt: "Generated frame after colour pass",
          label: "Colour pass",
          filter: "saturate(1.35) contrast(1.08)",
        }}
        position={position}
        onPositionChange={setPosition}
        showLabels={showLabels}
      />
      <div className="flex flex-wrap items-center gap-2">
        {[15, 50, 85].map((preset) => (
          <Button
            key={preset}
            variant={Math.round(position) === preset ? "default" : "outline"}
            size="sm"
            aria-pressed={Math.round(position) === preset}
            onClick={() => setPosition(preset)}
          >
            <span className="font-dotmatrix">{preset}%</span>
          </Button>
        ))}
        <label className="ml-auto inline-flex items-center gap-2 text-sm font-normal text-foreground">
          <Switch checked={showLabels} onCheckedChange={setShowLabels} aria-label="Show side labels" />
          Labels
        </label>
      </div>
    </div>
  )
}
