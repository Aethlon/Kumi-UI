import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { ContextInspector } from "@kumi/ui/context-inspector"

const SEGMENTS = [
  { id: "system", label: "System prompt", tokens: 4200, color: "var(--brand)", description: "Instructions and tool rules" },
  { id: "files", label: "Files", tokens: 38_400, color: "var(--rx-sky)", description: "Attached repo files" },
  { id: "conversation", label: "Conversation", tokens: 21_900, color: "var(--rx-emerald)", description: "Prior turns in this thread" },
  { id: "memory", label: "Memory", tokens: 9_600, color: "var(--rx-violet)", description: "Saved workspace memory" },
]

export function ContextInspectorExample() {
  const [extraTurns, setExtraTurns] = useState(0)
  const segments = SEGMENTS.map((segment) =>
    segment.id === "conversation"
      ? { ...segment, tokens: segment.tokens + extraTurns * 3200 }
      : segment,
  )
  return (
    <div className="grid w-full max-w-md gap-3">
      <ContextInspector segments={segments} total={200_000} />
      <div>
        <Button type="button" variant="outline" size="sm" onClick={() => setExtraTurns((v) => Math.min(6, v + 1))}>
          Add a turn
        </Button>
      </div>
    </div>
  )
}
