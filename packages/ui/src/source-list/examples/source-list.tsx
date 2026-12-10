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
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full max-w-md gap-3">
      <SourceList
        sources={SOURCES}
        onPinToggle={(source, pinned) =>
          setLast(`${pinned ? "pinned" : "unpinned"} ${source.id}`)
        }
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
