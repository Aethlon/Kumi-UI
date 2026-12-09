import { useState } from "react"

import { ImageGrid } from "@kumi/ui/image-grid"
import { useDemoValues } from "@kumi/ui/playground"

function tileSvg(c1: string, c2: string, orb: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 520"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="520" height="520" fill="url(#g)"/><circle cx="365" cy="145" r="56" fill="${orb}" opacity=".85"/><path d="M0 365 Q180 265 340 345 T520 305 L520 520 L0 520 Z" fill="#141416"/><path d="M0 435 Q230 355 520 415 L520 520 L0 520 Z" fill="#09090b"/></svg>`,
  )}`
}

const IMAGES = [
  { id: "dunes", src: tileSvg("#18181b", "#f59e0b", "#fbbf24"), alt: "Dune ridge generated plate", caption: "Dunes" },
  { id: "forest", src: tileSvg("#064e3b", "#10b981", "#34d399"), alt: "Forest generated plate", caption: "Forest" },
  { id: "coast", src: tileSvg("#0f172a", "#3b82f6", "#38bdf8"), alt: "Coast generated plate", caption: "Coast" },
  { id: "city", src: tileSvg("#1e1b4b", "#8b5cf6", "#a78bfa"), alt: "City generated plate", caption: "City" },
  { id: "field", src: tileSvg("#141416", "#22d3ee", "#34d399"), alt: "Field generated plate", caption: "Field" },
  { id: "peak", src: tileSvg("#31102f", "#fb7185", "#fbbf24"), alt: "Peak generated plate", caption: "Peak" },
]

type Values = {
  columns: "2" | "3" | "4"
  aspect: "square" | "standard" | "video"
  multiple: boolean
}

export default function ImageGridDemo() {
  const v = useDemoValues<Values>("image-grid")
  const [selected, setSelected] = useState<string[]>(["dunes"])
  const cols = Number(v.columns || "3") as 2 | 3 | 4

  return (
    <div className="grid w-full max-w-2xl min-w-0 gap-3">
      <ImageGrid
        images={IMAGES}
        label="Generated candidates"
        columns={cols}
        aspect={v.aspect}
        multiple={v.multiple}
        selectedIds={selected}
        onSelectionChange={(ids) => setSelected(ids)}
      />
    </div>
  )
}
