import * as React from "react"

import type { AssetItem } from "@kumi/ui/asset-card"
import { AssetPicker } from "@kumi/ui/asset-picker"
import { Button } from "@kumi/ui/button"

const ASSETS: AssetItem[] = [
  { id: "p1", name: "relay-hero.png", kind: "image", src: "https://picsum.photos/seed/kumi-pick-1/640/480", size: "2.4 MB", dimensions: "1920×1080" },
  { id: "p2", name: "launch-cut.mp4", kind: "video", src: "https://picsum.photos/seed/kumi-pick-2/640/480", size: "48.1 MB", dimensions: "1280×720", duration: "03:12" },
  { id: "p3", name: "voice-note.aac", kind: "audio", size: "860 KB", duration: "00:42" },
  { id: "p4", name: "poster-variant.png", kind: "image", src: "https://picsum.photos/seed/kumi-pick-4/640/480", size: "1.8 MB", dimensions: "1080×1080" },
  { id: "p5", name: "spec-sheet.pdf", kind: "file", size: "312 KB" },
  { id: "p6", name: "broll-wide.mp4", kind: "video", src: "https://picsum.photos/seed/kumi-pick-6/640/480", size: "96.3 MB", dimensions: "1920×1080", duration: "01:47" },
]

export default function AssetPickerDemo() {
  const [result, setResult] = React.useState("Search, tick assets, then confirm")

  return (
    <div className="flex w-full min-w-0 max-w-3xl flex-col gap-3">
      <AssetPicker
        assets={ASSETS}
        defaultSelectedIds={["p1"]}
        onCancel={() => setResult("Cancelled")}
        onConfirm={(ids, assets) =>
          setResult(`Confirmed ${ids.length}: ${assets.map((asset) => asset.name).join(", ")}`)
        }
      />
      <div className="flex flex-wrap items-center gap-2 px-1">
        <Button variant="secondary" size="sm" onClick={() => setResult("Search, tick assets, then confirm")}>
          Reset demo
        </Button>
        <p aria-live="polite" className="min-w-0 flex-1 truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {result}
        </p>
      </div>
    </div>
  )
}
