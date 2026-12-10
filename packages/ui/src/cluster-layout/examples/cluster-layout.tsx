import { useState } from "react"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { ClusterLayout } from "@kumi/ui/cluster-layout"

type Justify = "start" | "center" | "between"

const JUSTIFY_OPTIONS: { value: Justify; label: string }[] = [
  { value: "start", label: "Start" },
  { value: "center", label: "Center" },
  { value: "between", label: "Spread" },
]

const TAGS = ["Routing", "Telemetry", "Reduced-motion", "Obsidian", "Dotmatrix", "WCAG 2.2"]

export default function ClusterLayoutDemo() {
  const [justify, setJustify] = useState<Justify>("start")
  const [selected, setSelected] = useState<string[]>(["Routing"])

  function toggleTag(tag: string) {
    setSelected((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    )
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {JUSTIFY_OPTIONS.map((option) => (
          <Button
            key={option.value}
            type="button"
            size="sm"
            variant={justify === option.value ? "default" : "outline"}
            aria-pressed={justify === option.value}
            onClick={() => setJustify(option.value)}
          >
            {option.label}
          </Button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {selected.length} selected
        </span>
      </div>
      <ClusterLayout justify={justify} size="sm">
        {TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-pressed={selected.includes(tag)}
            onClick={() => toggleTag(tag)}
            className="rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Badge variant={selected.includes(tag) ? "default" : "outline"}>{tag}</Badge>
          </button>
        ))}
      </ClusterLayout>
    </div>
  )
}
