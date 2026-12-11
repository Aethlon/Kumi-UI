import * as React from "react"

import type { AssetItem } from "@kumi/ui/asset-card"
import { AssetList } from "@kumi/ui/asset-list"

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

function iconThumb(c1: string, c2: string, accent: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="160" height="160" fill="url(#g)"/><circle cx="112" cy="48" r="22" fill="${accent}" opacity=".85"/><path d="M0 116 L54 78 L104 112 L160 88 L160 160 L0 160 Z" fill="#141416"/></svg>`,
  )}`
}

const INITIAL: AssetItem[] = [
  { id: "l1", name: "relay-hero.png", kind: "image", src: iconThumb("#0f172a", "#3b82f6", "#fbbf24"), size: "2.4 MB", dimensions: "1920×1080", modified: "08:42" },
  { id: "l2", name: "launch-cut.mp4", kind: "video", src: iconThumb("#064e3b", "#10b981", "#38bdf8"), size: "48.1 MB", dimensions: "1280×720", modified: "YESTERDAY" },
  { id: "l3", name: "voice-note.aac", kind: "audio", size: "860 KB", duration: "00:42", modified: "MON 09:15" },
  { id: "l4", name: "spec-sheet.pdf", kind: "file", size: "312 KB", modified: "MON 08:03" },
]

const STAGES: readonly (readonly string[])[] = [
  ["l1"],
  ["l1", "l2"],
  ["l3"],
  [],
]

export default function AssetListDemo() {
  const [assets, setAssets] = React.useState(INITIAL)
  const [selected, setSelected] = React.useState<string[]>(["l1"])
  const [action, setAction] = React.useState("Tick a row to select it")
  const loop = useLivingLoop(() =>
    setSelected((current) => {
      const index = STAGES.findIndex(
        (stage) => stage.length === current.length && stage.every((id) => current.includes(id)),
      )
      return [...(STAGES[(index + 1) % STAGES.length] ?? STAGES[0] ?? [])]
    }),
  )

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-3xl flex-col gap-3">
      <AssetList
        title="Library"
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
        {action}
      </p>
    </div>
  )
}
