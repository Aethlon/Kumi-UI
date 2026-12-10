import * as React from "react"

import { CitationList } from "@kumi/ui/citation-list"

export function CitationListExample() {
  const [focused, setFocused] = React.useState<string | null>(null)

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-col gap-3">
      <CitationList
        claim="Heartbeats run every 30 seconds, and relevance decays hourly — hover a source to focus the claim it supports."
        citations={[
          { id: "c1", title: "Relay telemetry handbook", source: "Handbook", excerpt: "Heartbeats arrive every 30 seconds; two consecutive misses mark a relay offline.", locator: "§2", url: "https://example.com/telemetry" },
          { id: "c2", title: "Vector search: scoring", source: "Handbook · Engineering", excerpt: "Relevance is cosine similarity with a recency decay of 0.02 per hour.", locator: "§4.1", year: 2026 },
          { id: "c3", title: "Incident 0420 postmortem", source: "Ops archive", excerpt: "Archive mirroring lagged for 40 minutes behind the console during the outage.", year: 2025 },
        ]}
        onCitationFocus={(citation) => setFocused(citation.title)}
      />
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {focused ? `FOCUSED · ${focused.toUpperCase()}` : "HOVER A CITATION TO FOCUS IT"}
      </p>
    </div>
  )
}

export default CitationListExample
