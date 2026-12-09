import { useState } from "react"

import { BeforeAfterSlider } from "@kumi/ui/before-after-slider"
import { Button } from "@kumi/ui/button"
import { Switch } from "@kumi/ui/switch"

const SRC = "https://picsum.photos/seed/kumi-before-after/960/540"

export default function BeforeAfterSliderDemo() {
  const [value, setValue] = useState(50)
  const [showLabels, setShowLabels] = useState(true)

  return (
    <div className="grid w-full max-w-xl min-w-0 gap-3">
      <BeforeAfterSlider
        before={{
          src: SRC,
          alt: "Generated frame before sharpening",
          label: "Soft",
          filter: "blur(2px) brightness(0.95)",
        }}
        after={{
          src: SRC,
          alt: "Generated frame after sharpening",
          label: "Sharp",
          filter: "contrast(1.12) saturate(1.15)",
        }}
        value={value}
        onValueChange={setValue}
        showLabels={showLabels}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setValue(0)}>
          <span className="font-dotmatrix">BEFORE 0%</span>
        </Button>
        <Button variant="outline" size="sm" onClick={() => setValue(100)}>
          <span className="font-dotmatrix">AFTER 100%</span>
        </Button>
        <label className="ml-auto inline-flex items-center gap-2 text-sm font-normal text-foreground">
          <Switch checked={showLabels} onCheckedChange={setShowLabels} aria-label="Show side labels" />
          Labels
        </label>
      </div>
    </div>
  )
}
