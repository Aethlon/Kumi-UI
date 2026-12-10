import * as React from "react"

import { SearchSheet } from "@kumi/ui/search-sheet"

export default function SearchSheetDemo() {
  const [picked, setPicked] = React.useState("none")

  return (
    <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
      <SearchSheet onSelect={(_id, result) => setPicked(result.title)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        PICKED / {picked.toUpperCase()}
      </p>
    </div>
  )
}
