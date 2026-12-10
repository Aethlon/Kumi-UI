import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { ContextViewer } from "@kumi/ui/context-viewer"

export function ContextViewerExample() {
  const [turns, setTurns] = useState(0)

  const segments = [
    { id: "system", label: "System", tokens: 4200, color: "var(--brand)" },
    { id: "conversation", label: "Conversation", tokens: 21_900 + turns * 12_800, color: "var(--rx-emerald)" },
    { id: "files", label: "Files", tokens: 38_400, color: "var(--rx-sky)" },
    { id: "tools", label: "Tool results", tokens: 14_200, color: "var(--rx-amber)" },
  ]

  return (
    <div className="grid w-full max-w-md gap-3">
      <ContextViewer total={128_000} segments={segments} />
      <ContextViewer total={128_000} used={104_000} label="Without segments" showLegend={false} />
      <div>
        <Button type="button" variant="outline" size="sm" onClick={() => setTurns((v) => Math.min(4, v + 1))}>
          Add a turn
        </Button>
      </div>
    </div>
  )
}
