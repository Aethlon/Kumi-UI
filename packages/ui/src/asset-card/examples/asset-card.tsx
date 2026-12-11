import * as React from "react"

import { AssetCard, type AssetItem } from "@kumi/ui/asset-card"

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

const STAGES: readonly (readonly string[])[] = [
  ["hero"],
  ["hero", "walkthrough"],
  ["voice-note"],
  [],
]

export default function AssetCardDemo() {
  const [selected, setSelected] = React.useState<string[]>(["hero"])
  const [action, setAction] = React.useState("Select a card, or use its actions")
  const loop = useLivingLoop(() =>
    setSelected((current) => {
      const index = STAGES.findIndex(
        (stage) => stage.length === current.length && stage.every((id) => current.includes(id)),
      )
      return [...(STAGES[(index + 1) % STAGES.length] ?? STAGES[0] ?? [])]
    }),
  )

  function toggle(asset: AssetItem, next: boolean) {
    setSelected((current) =>
      next ? [...current, asset.id] : current.filter((id) => id !== asset.id)
    )
    setAction(`${next ? "Selected" : "Cleared"} ${asset.name}`)
  }

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-3xl flex-col gap-3">
      <div className="s02-list-in grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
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
