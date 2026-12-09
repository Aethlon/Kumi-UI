import * as React from "react"

import { AssetCard, type AssetItem } from "@kumi/ui/asset-card"

const ASSETS: AssetItem[] = [
  {
    id: "hero",
    name: "hero-relay.png",
    kind: "image",
    src: "https://picsum.photos/seed/kumi-relay-hero/640/480",
    size: "2.4 MB",
    dimensions: "1920×1080",
  },
  {
    id: "walkthrough",
    name: "walkthrough.mp4",
    kind: "video",
    src: "https://picsum.photos/seed/kumi-walkthrough/640/480",
    size: "48.1 MB",
    dimensions: "1280×720",
    duration: "03:12",
  },
  {
    id: "voice-note",
    name: "voice-note.aac",
    kind: "audio",
    size: "860 KB",
    duration: "00:42",
  },
]

export default function AssetCardDemo() {
  const [selected, setSelected] = React.useState<string[]>(["hero"])
  const [action, setAction] = React.useState("Select a card, or use its actions")

  function toggle(asset: AssetItem, next: boolean) {
    setSelected((current) =>
      next ? [...current, asset.id] : current.filter((id) => id !== asset.id)
    )
    setAction(`${next ? "Selected" : "Cleared"} ${asset.name}`)
  }

  return (
    <div className="flex w-full min-w-0 max-w-3xl flex-col gap-3">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {ASSETS.map((asset) => (
          <AssetCard
            key={asset.id}
            asset={asset}
            selected={selected.includes(asset.id)}
            onToggleSelect={toggle}
            onPreview={(item) => setAction(`Previewing ${item.name}`)}
            onDownload={(item) => setAction(`Downloading ${item.name}`)}
            onDelete={(item) => setAction(`Delete requested for ${item.name}`)}
          />
        ))}
      </div>
      <p aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {selected.length} selected · {action}
      </p>
    </div>
  )
}
