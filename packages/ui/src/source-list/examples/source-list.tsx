import * as React from "react"

import { SourceList } from "@kumi/ui/source-list"
import type { SourceListSource } from "@kumi/ui/source-list"

const SOURCES: SourceListSource[] = [
  {
    id: "s1",
    title: "Kumi token architecture",
    url: "https://kumi.aethlon.xyz/docs",
    snippet: "Tokens flow primitives, then semantic, then themes.",
    kind: "doc",
    accessed: "2026-12-08",
    relevance: 91,
  },
  {
    id: "s2",
    title: "Base UI releases",
    url: "https://base-ui.com",
    snippet: "Highlight state follows data-highlighted during traversal.",
    kind: "web",
    accessed: "2026-12-10",
    relevance: 73,
  },
  {
    id: "s3",
    title: "Legacy dashboard changelog",
    url: "https://example.com/changelog",
    kind: "web",
    accessed: "2026-11-02",
    relevance: 34,
  },
]

export default function SourceListDemo() {
  const [pinnedIds, setPinnedIds] = React.useState<string[]>(["s1"])
  const [last, setLast] = React.useState("none")
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (paused.current) return
      setPinnedIds((current) => {
        const index = SOURCES.findIndex((source) => source.id === current[0])
        const next = SOURCES[(index + 1) % SOURCES.length]
        return next ? [next.id] : []
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  return (
    <div
      className="grid w-full max-w-md gap-3"
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
      onPointerDown={() => setAuto(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setAuto(false)
      }}
    >
      <SourceList
        sources={SOURCES}
        pinnedIds={pinnedIds}
        onPinToggle={(source, pinned) => {
          setPinnedIds((current) =>
            pinned
              ? [source.id, ...current.filter((id) => id !== source.id)]
              : current.filter((id) => id !== source.id),
          )
          setLast(`${pinned ? "pinned" : "unpinned"} ${source.id}`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()} · {auto ? "AUTO" : "MANUAL"}
      </p>
    </div>
  )
}
