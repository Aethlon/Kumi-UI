import * as React from "react"

import { LogSearch } from "@kumi/ui/log-search"

const LINES = [
  "worker-3 connected to queue",
  "retrying request to api after timeout",
  "job #A013F finished in 412ms",
  "retry budget exhausted for worker-3",
  "cache warmup finished in 84ms",
]

export default function LogSearchExample() {
  const [query, setQuery] = React.useState("")
  const [current, setCurrent] = React.useState(1)

  const matches = LINES.filter((line) => query && line.toLowerCase().includes(query.toLowerCase()))
  const matchCount = query ? matches.length : undefined

  function step(direction: 1 | -1) {
    if (matches.length === 0) return
    setCurrent((value) => ((value - 1 + direction + matches.length) % matches.length) + 1)
  }

  const activeLine = query && matches.length > 0 ? matches[Math.min(current, matches.length) - 1] : null

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <LogSearch
        value={query}
        onValueChange={(next) => {
          setQuery(next)
          setCurrent(1)
        }}
        matchCount={matchCount}
        currentMatch={current}
        onNext={() => step(1)}
        onPrev={() => step(-1)}
      />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {activeLine ? "Match " + String(current) + ": " + activeLine : query ? "No matches in the sample lines." : "Type retry above, then step with Enter."}
      </p>
    </div>
  )
}
