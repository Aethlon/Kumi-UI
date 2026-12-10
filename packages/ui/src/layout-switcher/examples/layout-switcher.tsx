import { useState } from "react"

import { LayoutSwitcher, type LayoutMode } from "@kumi/ui/layout-switcher"

function Pane({ label }: { label: string }) {
  return (
    <div className="flex min-h-16 items-center justify-center rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground">
      {label}
    </div>
  )
}

export default function LayoutSwitcherExample() {
  const [layout, setLayout] = useState<LayoutMode>("single")

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <LayoutSwitcher value={layout} onValueChange={setLayout} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          LAYOUT · {layout.toUpperCase()}
        </span>
      </div>
      {layout === "single" ? (
        <Pane label="Single pane" />
      ) : layout === "split" ? (
        <div className="grid grid-cols-2 gap-2">
          <Pane label="Primary" />
          <Pane label="Detail" />
        </div>
      ) : (
        <div className="grid gap-2">
          <Pane label="Stacked top" />
          <Pane label="Stacked bottom" />
        </div>
      )}
      <LayoutSwitcher iconOnly size="sm" label="Icon layout" />
    </div>
  )
}
