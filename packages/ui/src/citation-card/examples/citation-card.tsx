import * as React from "react"

import { CitationCard } from "@kumi/ui/citation-card"
import { Button } from "@kumi/ui/button"

export function CitationCardExample() {
  const [highlighted, setHighlighted] = React.useState(false)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <CitationCard
        index={3}
        title="Vector search: scoring"
        source="Relay telemetry handbook"
        excerpt="Relevance is cosine similarity with a recency decay of 0.02 per hour. The decay is applied after the candidate cutoff, so stale-but-exact matches still surface before ranking."
        url="https://example.com/vector/scoring"
        locator="§4.1"
        year={2026}
        highlighted={highlighted}
      />
      <Button
        type="button"
        size="sm"
        variant="secondary"
        aria-pressed={highlighted}
        onClick={() => setHighlighted((prev) => !prev)}
        className="w-fit"
      >
        {highlighted ? "Clear focus" : "Focus this citation"}
      </Button>
    </div>
  )
}

export default CitationCardExample
