import * as React from "react"

import { SortMenu } from "@kumi/ui/sort-menu"

export default function SortMenuDemo() {
  const [sort, setSort] = React.useState("updated")
  const [dir, setDir] = React.useState<"asc" | "desc">("desc")

  return (
    <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
      <SortMenu value={sort} direction={dir} onValueChange={(value) => setSort(value)} onDirectionChange={(value) => setDir(value)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SORT / {sort.toUpperCase()} {dir === "asc" ? "ASC" : "DESC"}
      </p>
    </div>
  )
}
