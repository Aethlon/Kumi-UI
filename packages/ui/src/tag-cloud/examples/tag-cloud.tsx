import * as React from "react"

import { TagCloud, type TagCloudTag } from "@kumi/ui/tag-cloud"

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
  const [selected, setSelected] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <TagCloud
        tags={tags}
        selectedId={selected ?? undefined}
        onTagSelect={(tag) => setSelected(tag.id)}
        hrefForTag={(tag) => `#/tags/${tag.id}`}
      />
      <p aria-live="polite" className="text-xs font-normal text-muted-foreground">
        {selected
          ? `Browsing tag: ${tags.find((tag) => tag.id === selected)?.label ?? selected}`
          : "Pick a tag to browse its items."}
      </p>
    </div>
  )
}
