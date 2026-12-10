import { useState } from "react"

import { HeartbeatLine } from "@kumi/ui/heartbeat-line"

export default function HeartbeatLineDemo() {
  const [beats, setBeats] = useState(3)
  const [animated, setAnimated] = useState(true)

  return (
    <div className="grid w-full max-w-md gap-3">
      <HeartbeatLine beats={beats} animated={animated} label="Heartbeat trace" />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setBeats((current) => (current >= 5 ? 2 : current + 1))}
          className="rounded-md border border-border/35 bg-card px-2.5 py-1.5 text-sm text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          Change beats
        </button>
        <button
          type="button"
          aria-pressed={animated}
          onClick={() => setAnimated((current) => !current)}
          className="rounded-md border border-border/35 bg-card px-2.5 py-1.5 text-sm text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {animated ? "Hold trace" : "Resume sweep"}
        </button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`${beats} BEATS · ${animated ? "SWEEPING" : "HELD"}`}
      </p>
    </div>
  )
}
