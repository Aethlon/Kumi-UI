import * as React from "react"

import { ChainOfThoughtView } from "@kumi/ui/chain-of-thought-view"
import type { ChainOfThoughtStep } from "@kumi/ui/chain-of-thought-view"

const STEPS: ChainOfThoughtStep[] = [
  {
    id: "t1",
    title: "Frame the token rule",
    thought:
      "The question is about which tokens components may reference. The guide splits layers primitives → semantic → themes, so the answer lives in the semantic layer.",
    durationMs: 640,
    confidence: 88,
  },
  {
    id: "t2",
    title: "Check the interaction edge case",
    thought:
      "Menu and select highlighting uses data-highlighted during keyboard traversal. If a claim said data-active it would contradict the Base UI notes, so I verified there first.",
    durationMs: 1120,
    confidence: 76,
    toolRefs: ["search", "read:base-ui-notes"],
  },
  {
    id: "t3",
    title: "Consider the legacy counterexample",
    thought:
      "An archived card predates the migration and uses a raw class. That is a counterexample to the historical record, not to the current rule — worth flagging rather than hiding.",
    durationMs: 890,
    confidence: 64,
    branched: true,
  },
]

export default function ChainOfThoughtViewDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full max-w-md gap-3">
      <ChainOfThoughtView
        steps={STEPS}
        summary="Grounded on the token guide and Base UI notes"
        defaultOpenIds={["t1"]}
        onToggleStep={(step, open) =>
          setLast(`${open ? "opened" : "closed"} ${step.id}`)
        }
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST TOGGLE / {last.toUpperCase()}
      </p>
    </div>
  )
}
