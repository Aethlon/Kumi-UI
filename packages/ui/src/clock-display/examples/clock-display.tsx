import { useState } from "react"
import { Pause, Play } from "@phosphor-icons/react"

import { ClockDisplay } from "@kumi/ui/clock-display"

const FIXED = new Date(2026, 0, 15, 8, 42, 30)

export default function ClockDisplayDemo() {
  const [frozen, setFrozen] = useState(false)

  return (
    <div className="flex flex-col items-start gap-4">
      <ClockDisplay label="Ops wall clock" now={frozen ? FIXED : undefined} />
      <button
        type="button"
        aria-pressed={frozen}
        onClick={() => setFrozen((f) => !f)}
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {frozen ? (
          <>
            <Play size={14} weight="light" aria-hidden /> Resume live clock
          </>
        ) : (
          <>
            <Pause size={14} weight="light" aria-hidden /> Freeze at 08:42
          </>
        )}
      </button>
    </div>
  )
}
