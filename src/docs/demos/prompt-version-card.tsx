import * as React from "react"

import {
  PromptVersionCard,
  type PromptVersion,
} from "@/components/ui/prompt-version-card"

export default function PromptVersionCardDemo() {
  const [selected, setSelected] = React.useState<PromptVersion | null>(null)

  return (
    <div className="flex flex-col items-center gap-3">
      <PromptVersionCard
        title="Support reply prompt"
        versions={[
          { version: 5, label: "Stricter citations", score: 0.94, active: true },
          { version: 4, label: "Balanced tone", score: 0.91 },
          { version: 3, label: "Shorter answers", score: 0.88 },
          { version: 2, label: "Baseline", score: 0.85 },
        ]}
        diffSummary="+24 −18 vs previous"
        onSelect={setSelected}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {selected
          ? `SELECTED v${String(selected.version).replace(/^v/i, "")} · ${selected.label ?? ""}`
          : "SELECT A REVISION TO INSPECT IT"}
      </p>
    </div>
  )
}
