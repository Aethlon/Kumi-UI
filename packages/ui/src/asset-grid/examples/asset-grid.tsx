import * as React from "react"

import type { AssetItem } from "@kumi/ui/asset-card"
import { AssetGrid } from "@kumi/ui/asset-grid"

const INITIAL: AssetItem[] = [
  { id: "a1", name: "relay-hero.png", kind: "image", src: "https://picsum.photos/seed/kumi-grid-1/640/480", size: "2.4 MB", dimensions: "1920×1080" },
  { id: "a2", name: "launch-cut.mp4", kind: "video", src: "https://picsum.photos/seed/kumi-grid-2/640/480", size: "48.1 MB", dimensions: "1280×720", duration: "03:12" },
  { id: "a3", name: "voice-note.aac", kind: "audio", size: "860 KB", duration: "00:42" },
  { id: "a4", name: "spec-sheet.pdf", kind: "file", size: "312 KB" },
  { id: "a5", name: "poster-variant.png", kind: "image", src: "https://picsum.photos/seed/kumi-grid-5/640/480", size: "1.8 MB", dimensions: "1080×1080" },
  { id: "a6", name: "broll-wide.mp4", kind: "video", src: "https://picsum.photos/seed/kumi-grid-6/640/480", size: "96.3 MB", dimensions: "1920×1080", duration: "01:47" },
]

export default function AssetGridDemo() {
  const [assets, setAssets] = React.useState(INITIAL)
  const [selected, setSelected] = React.useState<string[]>(["a1"])
  const [action, setAction] = React.useState("Tick a card to select it")

  return (
    <div className="flex w-full min-w-0 max-w-4xl flex-col gap-3">
      <AssetGrid
        title="Generated assets"
        assets={assets}
        selectedIds={selected}
        onSelectionChange={setSelected}
        onPreview={(asset) => setAction(`Previewing ${asset.name}`)}
        onDownload={(asset) => setAction(`Downloading ${asset.name}`)}
        onDelete={(asset) => {
          setAssets((current) => current.filter((item) => item.id !== asset.id))
          setSelected((current) => current.filter((id) => id !== asset.id))
          setAction(`Deleted ${asset.name}`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {selected.length} selected · {action}
      </p>
    </div>
  )
}
