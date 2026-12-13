import * as React from "react"

import { ThinkingSelector, type ThinkingSelection } from "@kumi/ui/thinking-selector"

function ThinkingSelectorExample() {
  const [selection, setSelection] = React.useState<ThinkingSelection>({
    modelId: "claude-sonnet-4-5",
    thinking: "high",
  })

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <ThinkingSelector value={selection} onChange={setSelection} />
      <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase" aria-live="polite">
        onChange → {selection.modelId} · {selection.thinking}
      </p>
    </div>
  )
}

export default ThinkingSelectorExample
