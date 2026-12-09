import * as React from "react"

import type { AssetItem } from "@kumi/ui/asset-card"
import { AssetList } from "@kumi/ui/asset-list"

const INITIAL: AssetItem[] = [
  { id: "l1", name: "relay-hero.png", kind: "image", src: "https://picsum.photos/seed/kumi-list-1/160/160", size: "2.4 MB", dimensions: "1920×1080", modified: "08:42" },
  { id: "l2", name: "launch-cut.mp4", kind: "video", src: "https://picsum.photos/seed/kumi-list-2/160/160", size: "48.1 MB", dimensions: "1280×720", modified: "YESTERDAY" },
  { id: "l3", name: "voice-note.aac", kind: "audio", size: "860 KB", duration: "00:42", modified: "MON 09:15" },
  { id: "l4", name: "spec-sheet.pdf", kind: "file", size: "312 KB", modified: "MON 08:03" },
]

export default function AssetListDemo() {
  const [assets, setAssets] = React.useState(INITIAL)
  const [action, setAction] = React.useState("Tick a row to select it")

  return (
    <div className="flex w-full min-w-0 max-w-3xl flex-col gap-3">
      <AssetList
        title="Library"
        assets={assets}
        defaultSelectedIds={["l1"]}
        onPreview={(asset) => setAction(`Previewing ${asset.name}`)}
        onDownload={(asset) => setAction(`Downloading ${asset.name}`)}
        onDelete={(asset) => {
          setAssets((current) => current.filter((item) => item.id !== asset.id))
          setAction(`Deleted ${asset.name}`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {action}
      </p>
    </div>
  )
}
