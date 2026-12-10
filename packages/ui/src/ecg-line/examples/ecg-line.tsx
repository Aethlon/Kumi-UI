import { useState } from "react"

import { EcgLine } from "@kumi/ui/ecg-line"
import type { EcgLineTone } from "@kumi/ui/ecg-line"

const TONES: EcgLineTone[] = ["rose", "emerald", "brand", "amber"]

export default function EcgLineDemo() {
  const [animated, setAnimated] = useState(true)
  const [toneIndex, setToneIndex] = useState(0)

  return (
    <div className="grid w-full max-w-md gap-3">
      <EcgLine animated={animated} tone={TONES[toneIndex]} label="ECG trace, lead II" />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={animated}
          onClick={() => setAnimated((current) => !current)}
          className="rounded-md border border-border/35 bg-card px-2.5 py-1.5 text-sm text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {animated ? "Hold trace" : "Resume sweep"}
        </button>
        <button
          type="button"
          onClick={() => setToneIndex((current) => (current + 1) % TONES.length)}
          className="rounded-md border border-border/35 bg-card px-2.5 py-1.5 text-sm text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          Next tone
        </button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`TONE ${TONES[toneIndex]?.toUpperCase()} · ${animated ? "SWEEPING" : "HELD"}`}
      </p>
    </div>
  )
}
