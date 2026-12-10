import * as React from "react"

import { QuoteCard } from "@kumi/ui/quote-card"
import { Button } from "@kumi/ui/button"

const QUOTES = [
  {
    quote: "Deletion worked first try in staging, which never happens. The purge job respected the legal hold flag exactly as documented.",
    attribution: { name: "Priya Nair", role: "Platform lead" },
    source: "INTERVIEW · 2026-09-11",
    context: "Priya was reviewing the retention purge on staging ahead of the Q3 audit.",
  },
  {
    quote: "Short signpost: the new schedule is finally readable by the people who have to follow it.",
    attribution: { name: "Dev Patel", role: "Support engineer" },
    source: "TICKET #4821",
    context: "",
  },
]

export function QuoteCardExample() {
  const [index, setIndex] = React.useState(0)
  const current = QUOTES[index % QUOTES.length]

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <QuoteCard
        key={current.attribution.name}
        quote={current.quote}
        attribution={current.attribution}
        source={current.source}
        context={current.context || undefined}
      />
      <Button
        type="button"
        size="sm"
        variant="secondary"
        onClick={() => setIndex((prev) => prev + 1)}
        className="w-fit"
      >
        Next quote
      </Button>
    </div>
  )
}

export default QuoteCardExample
