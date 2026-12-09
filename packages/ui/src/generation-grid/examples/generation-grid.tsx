import * as React from "react"

import { GenerationGrid } from "@kumi/ui/generation-grid"
import { Button } from "@kumi/ui/button"
import { Switch } from "@kumi/ui/switch"

function GenerationGridExample() {
  const [selectedId, setSelectedId] = React.useState<string | null>("g1")
  const [loading, setLoading] = React.useState(true)
  const [action, setAction] = React.useState("")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <GenerationGrid
        selectedId={selectedId}
        loadingCount={loading ? 2 : 0}
        onSelect={setSelectedId}
        onUpscale={(id) => setAction(`Upscaling ${id} at 2×`)}
        onVary={(id) => setAction(`Varying ${id} — new seed queued`)}
        onDownload={(id) => setAction(`Downloaded ${id}.png`)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm font-normal text-foreground">
          <Switch checked={loading} onCheckedChange={setLoading} aria-label="Show loading placeholders" />
          Loading placeholders
        </label>
        <Button type="button" size="sm" variant="ghost" onClick={() => setSelectedId(null)}>Clear selection</Button>
      </div>
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {action ? action.toUpperCase() : "CLICK A CARD TO SELECT IT · TOGGLE QUEUED PLACEHOLDERS"}
      </p>
    </div>
  )
}

export { GenerationGridExample }
export default GenerationGridExample
