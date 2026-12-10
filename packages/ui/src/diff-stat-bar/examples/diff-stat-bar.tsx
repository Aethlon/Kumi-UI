import * as React from "react"

import { DiffStatBar } from "@kumi/ui/diff-stat-bar"
import { Button } from "@kumi/ui/button"

const PRESETS = [
  { label: "Mostly additions", additions: 84, deletions: 12, filesChanged: 4 },
  { label: "Mixed", additions: 31, deletions: 31, filesChanged: 2 },
  { label: "Mostly deletions", additions: 3, deletions: 57, filesChanged: 7 },
] as const

export default function DiffStatBarDemo() {
  const [index, setIndex] = React.useState(0)
  const preset = PRESETS[index]

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {PRESETS.map((p, i) => (
          <Button
            key={p.label}
            size="sm"
            variant={i === index ? "default" : "secondary"}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {p.label}
          </Button>
        ))}
      </div>
      <DiffStatBar additions={preset.additions} deletions={preset.deletions} filesChanged={preset.filesChanged} />
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {preset.label} — {preset.additions + preset.deletions} lines touched across {preset.filesChanged} files.
      </p>
    </div>
  )
}
