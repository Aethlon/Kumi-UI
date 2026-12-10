import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SuggestionCard } from "@kumi/ui/suggestion-card"

export default function SuggestionCardExample() {
  const [applied, setApplied] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(0)
  const [runId, setRunId] = React.useState(0)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <SuggestionCard
        key={runId}
        title="Move the deploy window to 09:00"
        description="Yesterday's 14:00 deploy collided with the incident bridge; mornings are quieter."
        tone="opportunity"
        confidence={81}
        meta="Release agent · 08:42"
        onApply={() => setApplied((value) => value + 1)}
        onDismiss={() => setDismissed((value) => value + 1)}
      />
      <SuggestionCard
        title="Pause the nightly backfill"
        description="The backfill saturated the read replica twice this week."
        tone="caution"
        confidence={67}
        meta="Infra agent · 07:15"
        onApply={() => setApplied((value) => value + 1)}
        onDismiss={() => setDismissed((value) => value + 1)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={applied === 0 && dismissed === 0 && runId === 0}
          onClick={() => {
            setApplied(0)
            setDismissed(0)
            setRunId((value) => value + 1)
          }}
          className="min-h-10 sm:min-h-7"
        >
          Reset suggestions
        </Button>
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          Applied: {applied} · Dismissed: {dismissed}
        </p>
      </div>
    </div>
  )
}
