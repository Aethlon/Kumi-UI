import { useState } from "react"

import { ImageGrid } from "@kumi/ui/image-grid"
import { Switch } from "@kumi/ui/switch"

const IMAGES = [
  { id: "dunes", src: "https://picsum.photos/seed/kumi-dunes/520/520", alt: "Dune ridge generated plate", caption: "Dunes" },
  { id: "forest", src: "https://picsum.photos/seed/kumi-forest/520/520", alt: "Forest generated plate", caption: "Forest" },
  { id: "coast", src: "https://picsum.photos/seed/kumi-coast/520/520", alt: "Coast generated plate", caption: "Coast" },
  { id: "city", src: "https://picsum.photos/seed/kumi-city/520/520", alt: "City generated plate", caption: "City" },
  { id: "field", src: "https://picsum.photos/seed/kumi-field/520/520", alt: "Field generated plate", caption: "Field" },
  { id: "peak", src: "https://picsum.photos/seed/kumi-peak/520/520", alt: "Peak generated plate", caption: "Peak" },
]

export default function ImageGridDemo() {
  const [multiple, setMultiple] = useState(true)
  const [selected, setSelected] = useState<string[]>(["dunes"])

  return (
    <div className="grid w-full max-w-2xl min-w-0 gap-3">
      <ImageGrid
        images={IMAGES}
        label="Generated candidates"
        multiple={multiple}
        selectedIds={selected}
        onSelectionChange={(ids) => setSelected(ids)}
      />
      <label className="inline-flex items-center gap-2 text-sm font-normal text-foreground">
        <Switch checked={multiple} onCheckedChange={setMultiple} aria-label="Allow multiple selection" />
        Multiple selection
      </label>
    </div>
  )
}
