import { useState } from "react"

import { ImagePreview } from "@kumi/ui/image-preview"
import { Switch } from "@kumi/ui/switch"

const IMAGES = [
  {
    id: "ridge",
    src: "https://picsum.photos/seed/kumi-ridge/960/540",
    alt: "Generated ridge landscape used as a preview",
    caption: "Ridge line at first light",
    meta: "SEED 11",
  },
  {
    id: "harbour",
    src: "https://picsum.photos/seed/kumi-harbour/960/540",
    alt: "Generated harbour scene used as a preview",
    caption: "Harbour stills, second pass",
    meta: "SEED 23",
  },
  {
    id: "studio",
    src: "https://picsum.photos/seed/kumi-studio/960/540",
    alt: "Generated studio scene used as a preview",
    caption: "Studio plate, final candidate",
    meta: "SEED 37",
  },
]

export default function ImagePreviewDemo() {
  const [showCaption, setShowCaption] = useState(true)
  const [position, setPosition] = useState(0)

  return (
    <div className="grid w-full max-w-xl min-w-0 gap-4">
      <ImagePreview
        images={IMAGES}
        showCaption={showCaption}
        onIndexChange={(next) => setPosition(next)}
      />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <label className="inline-flex items-center gap-2 text-sm font-normal text-foreground">
          <Switch checked={showCaption} onCheckedChange={setShowCaption} aria-label="Show caption" />
          Caption
        </label>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          IMAGE {String(position + 1).padStart(2, "0")} / {String(IMAGES.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  )
}
