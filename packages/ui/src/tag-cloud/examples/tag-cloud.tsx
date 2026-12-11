import * as React from "react"

import { TagCloud, type TagCloudTag } from "@kumi/ui/tag-cloud"

/* Living preview: a calm autoplay of the primary state change. It pauses on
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
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const tags: TagCloudTag[] = [
  { id: "design-systems", label: "design-systems", count: 128 },
  { id: "accessibility", label: "accessibility", count: 96 },
  { id: "motion", label: "motion", count: 71 },
  { id: "react", label: "react", count: 64 },
  { id: "tokens", label: "tokens", count: 45 },
  { id: "typography", label: "typography", count: 38 },
  { id: "telemetry", label: "telemetry", count: 24 },
  { id: "testing", label: "testing", count: 19 },
  { id: "docs", label: "docs" },
]

export default function TagCloudDemo() {
  const [selected, setSelected] = React.useState<string | null>(tags[0].id)
  const loop = useLivingLoop(() => {
    setSelected((current) => {
      const index = tags.findIndex((tag) => tag.id === current)
      return tags[(index + 1) % tags.length].id
    })
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <TagCloud
        tags={tags}
        selectedId={selected ?? undefined}
        onTagSelect={(tag) => {
          loop.handOver()
          setSelected(tag.id)
        }}
      />
      <p aria-live="polite" className="text-xs font-normal text-muted-foreground">
        {selected
          ? `Browsing tag: ${tags.find((tag) => tag.id === selected)?.label ?? selected}`
          : "Pick a tag to browse its items."}
      </p>
    </div>
  )
}
