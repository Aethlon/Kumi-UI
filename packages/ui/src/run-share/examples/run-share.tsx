import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunShare } from "@kumi/ui/run-share"

const LINKS = {
  a: "https://kumi.example/runs/RUN-0420",
  b: "https://kumi.example/runs/RUN-0417",
} as const

export default function RunShareDemo() {
  const [which, setWhich] = React.useState<keyof typeof LINKS>("a")
  const [copies, setCopies] = React.useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunShare url={LINKS[which]} subtitle={which === "a" ? "RUN-0420" : "RUN-0417"} onCopy={() => setCopies((n) => n + 1)} />
      <div className="flex flex-wrap items-center gap-1.5">
        {(Object.keys(LINKS) as (keyof typeof LINKS)[]).map((key) => (
          <Button
            key={key}
            type="button"
            size="xs"
            variant={which === key ? "secondary" : "ghost"}
            aria-pressed={which === key}
            onClick={() => setWhich(key)}
            className="font-dotmatrix text-[0.65rem] uppercase"
          >
            Run {key === "a" ? "0420" : "0417"}
          </Button>
        ))}
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          COPIES / {copies}
        </p>
      </div>
    </div>
  )
}
