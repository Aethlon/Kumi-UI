import { useState } from "react"

import { BeforeAfterSlider } from "@kumi/ui/before-after-slider"
import { Button } from "@kumi/ui/button"
import { useDemoValues } from "@kumi/ui/playground"

const PLATE_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="55%" stop-color="#1e293b"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs><rect width="960" height="540" fill="url(#sky)"/><circle cx="710" cy="145" r="78" fill="#fbbf24" opacity=".88"/><path d="M0 390 Q240 280 480 370 T960 320 L960 540 L0 540 Z" fill="#18181b"/><path d="M0 440 Q320 350 640 430 T960 400 L960 540 L0 540 Z" fill="#09090b"/><path d="M90 120 H250 M90 144 H195" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" opacity=".55"/></svg>`,
)}`

type Values = { showLabels: boolean }

export default function BeforeAfterSliderDemo() {
  const v = useDemoValues<Values>("before-after-slider")
  const [value, setValue] = useState(50)

  return (
    <div className="grid w-full max-w-xl min-w-0 gap-3">
      <BeforeAfterSlider
        before={{
          src: PLATE_SVG,
          alt: "Generated frame before sharpening",
          label: "Soft",
          filter: "blur(2.5px) brightness(0.88) saturate(0.7)",
        }}
        after={{
          src: PLATE_SVG,
          alt: "Generated frame after sharpening",
          label: "Sharp",
          filter: "contrast(1.16) saturate(1.25)",
        }}
        value={value}
        onValueChange={setValue}
        showLabels={v.showLabels}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setValue(0)}>
          <span className="font-dotmatrix">BEFORE 0%</span>
        </Button>
        <Button variant="outline" size="sm" onClick={() => setValue(100)}>
          <span className="font-dotmatrix">AFTER 100%</span>
        </Button>
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          SPLIT {Math.round(value)}%
        </span>
      </div>
    </div>
  )
}
