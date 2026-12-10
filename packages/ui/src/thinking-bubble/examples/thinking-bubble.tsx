import * as React from "react"

import { ThinkingBubble } from "@kumi/ui/thinking-bubble"

const PHASES = ["Thinking", "Reading sources", "Drafting reply"]

export default function ThinkingBubbleExample() {
  const [step, setStep] = React.useState(0)
  const label = PHASES[step % PHASES.length]
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ThinkingBubble sender="Assistant" avatarLabel="AI" label={label} elapsedLabel={`${String(step).padStart(2, "0")}s`} />
      <button type="button" onClick={() => setStep((n) => n + 1)}
        className="w-fit rounded-lg border border-border/35 bg-card px-2.5 py-1 text-xs font-normal text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none">
        Advance phase
      </button>
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">phase {String((step % PHASES.length) + 1).padStart(2, "0")} / 03</span>
    </div>
  )
}
