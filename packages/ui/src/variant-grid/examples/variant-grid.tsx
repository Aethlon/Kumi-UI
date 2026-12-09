import * as React from "react"

import { VariantGrid } from "@kumi/ui/variant-grid"
import { Button } from "@kumi/ui/button"
import { useDemoValues } from "@kumi/ui/playground"

type Values = { size: "md" | "sm" }

function VariantGridExample() {
  const v = useDemoValues<Values>("variant-grid")
  const [selected, setSelected] = React.useState("42107::Photo")
  const [prompt, setPrompt] = React.useState("origami fox on a sunlit desk")

  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <VariantGrid
        prompt={prompt}
        size={v.size}
        selectedId={selected}
        onSelect={(cell) => setSelected(cell.id)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setPrompt("neon alley at dusk, steam rising")}>
          Swap prompt
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => setSelected("")}>Clear selection</Button>
      </div>
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {selected ? `CHOSEN ${selected.replace("::", " · ").toUpperCase()}` : "PICK A CELL — ROWS ARE SEEDS, COLUMNS ARE STYLES"}
      </p>
    </div>
  )
}

export { VariantGridExample }
export default VariantGridExample
