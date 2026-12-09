import * as React from "react"

import { GenerationGrid } from "@kumi/ui/generation-grid"
import { Button } from "@kumi/ui/button"
import { useDemoValues } from "@kumi/ui/playground"

type Values = { loading: boolean }

function GenerationGridExample() {
  const v = useDemoValues<Values>("generation-grid")
  const [selectedId, setSelectedId] = React.useState<string | null>("g1")
  const [action, setAction] = React.useState("")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <GenerationGrid
        selectedId={selectedId}
        loadingCount={v.loading ? 2 : 0}
        onSelect={setSelectedId}
        onUpscale={(id) => setAction(`Upscaling ${id} at 2×`)}
        onVary={(id) => setAction(`Varying ${id} — new seed queued`)}
        onDownload={(id) => setAction(`Downloaded ${id}.png`)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" size="sm" variant="ghost" onClick={() => setSelectedId(null)}>
          Clear selection
        </Button>
        <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
          {action ? action.toUpperCase() : "CLICK A CARD TO SELECT IT OR TRIGGER AN ACTION"}
        </p>
      </div>
    </div>
  )
}

export { GenerationGridExample }
export default GenerationGridExample
