import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { GalleryBlock, type GalleryBlockItem, type GalleryBlockLayout } from "@kumi/ui/gallery-block"
import { cn } from "@kumi/utils"

function plate(c1: string, c2: string, orb: string, w = 800, h = 600) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/><circle cx="${Math.round(w * 0.72)}" cy="${Math.round(h * 0.28)}" r="${Math.round(Math.min(w, h) * 0.14)}" fill="${orb}" opacity=".85"/><path d="M0 ${Math.round(h * 0.72)} Q${Math.round(w * 0.35)} ${Math.round(h * 0.56)} ${w} ${Math.round(h * 0.68)} L${w} ${h} L0 ${h} Z" fill="#141416"/><path d="M0 ${Math.round(h * 0.85)} Q${Math.round(w * 0.65)} ${Math.round(h * 0.74)} ${w} ${Math.round(h * 0.84)} L${w} ${h} L0 ${h} Z" fill="#09090b"/></svg>`,
  )}`
}

const ITEMS: readonly GalleryBlockItem[] = [
  {
    id: "ridge",
    title: "Ridge line",
    caption: "Wide plate over the north ridge",
    meta: "SEED 11",
    kind: "Photo",
    aspect: "wide",
    src: plate("#0f172a", "#3b82f6", "#fbbf24", 960, 540),
  },
  {
    id: "harbour",
    title: "Harbour study",
    caption: "Vertical study, morning light",
    meta: "SEED 23",
    kind: "Study",
    aspect: "portrait",
    src: plate("#09090b", "#0ea5e9", "#34d399", 600, 800),
  },
  {
    id: "dunes",
    title: "Dune field",
    caption: "Tall crop of the dune crest",
    meta: "SEED 07",
    kind: "Photo",
    aspect: "tall",
    src: plate("#18181b", "#f59e0b", "#fb7185", 600, 1000),
  },
  {
    id: "studio",
    title: "Studio plate",
    caption: "Square plate shot on matte ash",
    meta: "SEED 31",
    kind: "Plate",
    aspect: "square",
    src: plate("#1e1b4b", "#8b5cf6", "#38bdf8", 640, 640),
  },
  {
    id: "coast",
    title: "Coast path",
    caption: "Landscape pass along the shore",
    meta: "SEED 41",
    kind: "Photo",
    aspect: "landscape",
    src: plate("#064e3b", "#10b981", "#fef08a", 800, 600),
  },
  {
    id: "forest",
    title: "Forest floor study",
    caption: "Understory notes in portrait",
    meta: "SEED 53",
    kind: "Study",
    aspect: "portrait",
    src: plate("#141416", "#22d3ee", "#a78bfa", 600, 800),
  },
  {
    id: "peak",
    title: "Peak plate",
    caption: "Wide plate, summit at rest",
    meta: "SEED 67",
    kind: "Plate",
    aspect: "wide",
    src: plate("#31102f", "#fb7185", "#fbbf24", 960, 540),
  },
  {
    id: "pending",
    title: "Unrendered plate",
    caption: "Queued — thumb not rendered yet",
    meta: "SEED 71",
    kind: "Plate",
    aspect: "tall",
  },
]

const KINDS = ["All", "Photo", "Study", "Plate"] as const

type KindFilter = (typeof KINDS)[number]

const LAYOUTS = [
  { value: "masonry", label: "Masonry" },
  { value: "grid", label: "Grid" },
] as const

export function GalleryBlockExample() {
  const [layout, setLayout] = React.useState<GalleryBlockLayout>("masonry")
  const [kind, setKind] = React.useState<KindFilter>("All")
  const [selectedId, setSelectedId] = React.useState<string | null>(null)

  const visible = kind === "All" ? ITEMS : ITEMS.filter((item) => item.kind === kind)
  const selectedItem = ITEMS.find((item) => item.id === selectedId) ?? null

  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label="Filter by kind" className="flex flex-wrap items-center gap-1.5">
          {KINDS.map((option) => {
            const pressed = kind === option
            const count = option === "All" ? ITEMS.length : ITEMS.filter((item) => item.kind === option).length
            return (
              <Button
                key={option}
                type="button"
                size="sm"
                variant={pressed ? "secondary" : "ghost"}
                aria-pressed={pressed}
                onClick={() => setKind(option)}
                className={cn(!pressed && "border border-border/35")}
              >
                {option}{" "}
                <span className="font-dotmatrix text-xs text-muted-foreground">{count}</span>
              </Button>
            )
          })}
        </div>

        <div role="group" aria-label="Layout" className="flex shrink-0 items-center gap-1.5">
          {LAYOUTS.map((option) => {
            const pressed = layout === option.value
            return (
              <Button
                key={option.value}
                type="button"
                size="sm"
                variant={pressed ? "secondary" : "ghost"}
                aria-pressed={pressed}
                onClick={() => setLayout(option.value)}
                className={cn(!pressed && "border border-border/35")}
              >
                {option.label}
              </Button>
            )
          })}
        </div>
      </div>

      <GalleryBlock
        eyebrow="Selected work"
        title="Field gallery"
        description="Hover or tab to a piece for its caption. Activate a tile to select it — the readout below follows."
        items={visible}
        layout={layout}
        columns="3"
        selectedId={selectedId}
        onSelectedIdChange={(nextId) => setSelectedId(nextId)}
      />

      <div
        aria-live="polite"
        data-slot="gallery-block-readout"
        className="flex min-h-8 flex-wrap items-center gap-2 rounded-lg border border-border/35 bg-card px-3 py-1.5"
      >
        {selectedItem ? (
          <>
            <Badge variant="outline" className="font-dotmatrix">
              SELECTED
            </Badge>
            <span className="min-w-0 truncate text-sm font-normal text-foreground">
              {selectedItem.title}
            </span>
            {selectedItem.meta ? (
              <span className="font-dotmatrix text-xs text-muted-foreground">{selectedItem.meta}</span>
            ) : null}
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="ml-auto"
              onClick={() => setSelectedId(null)}
            >
              Clear
            </Button>
          </>
        ) : (
          <span className="text-sm font-normal text-muted-foreground">No piece selected</span>
        )}
      </div>
    </div>
  )
}

export function GalleryBlockEmptyExample() {
  return (
    <GalleryBlock
      eyebrow="Selected work"
      title="Nothing here yet"
      description="An empty gallery keeps the heading and shows a quiet well."
      items={[]}
    />
  )
}

export default GalleryBlockExample
