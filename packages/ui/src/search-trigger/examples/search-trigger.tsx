import * as React from "react"

import { SearchTrigger } from "@kumi/ui/search-trigger"

export default function SearchTriggerDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex w-full flex-col gap-3">
      <SearchTrigger
        placeholder="Search docs"
        meta="248"
        onOpen={() => setOpen((value) => !value)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SEARCH / {open ? "OPEN" : "CLOSED"}
      </p>
    </div>
  )
}
