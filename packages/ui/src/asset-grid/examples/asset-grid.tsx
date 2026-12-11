import * as React from "react"

import type { AssetItem } from "@kumi/ui/asset-card"
import { AssetGrid } from "@kumi/ui/asset-grid"

/* Living preview: a calm autoplay cycling the selection. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

function thumb(c1: string, c2: string, orb: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="640" height="480" fill="url(#g)"/><circle cx="460" cy="140" r="64" fill="${orb}" opacity=".85"/><path d="M0 350 Q220 250 420 330 T640 290 L640 480 L0 480 Z" fill="#141416"/><path d="M0 410 Q280 330 640 390 L640 480 L0 480 Z" fill="#09090b"/></svg>`,
  )}`
}

const INITIAL: AssetItem[] = [
  { id: "a1", name: "relay-hero.png", kind: "image", src: thumb("#0f172a", "#3b82f6", "#fbbf24"), size: "2.4 MB", dimensions: "1920×1080" },
  { id: "a2", name: "launch-cut.mp4", kind: "video", src: thumb("#064e3b", "#10b981", "#38bdf8"), size: "48.1 MB", dimensions: "1280×720", duration: "03:12" },
  { id: "a3", name: "voice-note.aac", kind: "audio", size: "860 KB", duration: "00:42" },
  { id: "a4", name: "spec-sheet.pdf", kind: "file", size: "312 KB" },
  { id: "a5", name: "poster-variant.png", kind: "image", src: thumb("#1e1b4b", "#8b5cf6", "#fb7185"), size: "1.8 MB", dimensions: "1080×1080" },
  { id: "a6", name: "broll-wide.mp4", kind: "video", src: thumb("#18181b", "#f59e0b", "#22d3ee"), size: "96.3 MB", dimensions: "1920×1080", duration: "01:47" },
]

const STAGES: readonly (readonly string[])[] = [
  ["a1"],
  ["a1", "a2"],
  ["a1", "a2", "a5"],
  [],
]

function nextSelection(current: string[]) {
  const index = STAGES.findIndex(
    (stage) => stage.length === current.length && stage.every((id) => current.includes(id)),
  )
  return [...(STAGES[(index + 1) % STAGES.length] ?? STAGES[0] ?? [])]
}

export default function AssetGridDemo() {
  const [assets, setAssets] = React.useState(INITIAL)
  const [selected, setSelected] = React.useState<string[]>(["a1"])
  const [action, setAction] = React.useState("Tick a card to select it")
  const loop = useLivingLoop(() => setSelected((current) => nextSelection(current)))

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-4xl flex-col gap-3">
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
