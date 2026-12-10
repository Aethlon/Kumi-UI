import * as React from "react"

import { LivenessMeter } from "@kumi/ui/liveness-meter"

export function LivenessMeterExample() {
  const [value, setValue] = React.useState(98)

  return (
    <div className="grid w-full max-w-md gap-3">
      <LivenessMeter
        label="API liveness"
        value={value}
        threshold={95}
        description="Share of successful probes over the last 5 minutes. The tick marks the live threshold."
      />
      <div className="flex flex-wrap items-center gap-2">
        {[100, 97, 82, 41].map((preset) => (
          <button
            key={preset}
            type="button"
            aria-pressed={value === preset}
            onClick={() => setValue(preset)}
            className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-background px-2.5 font-dotmatrix text-xs text-foreground tabular-nums transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
          >
            {`${preset}%`}
          </button>
        ))}
      </div>
    </div>
  )
}
