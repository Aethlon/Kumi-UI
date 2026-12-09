import * as React from "react"

import { SearchInput } from "@kumi/ui/search-input"

const RELAYS = [
  { id: "#A013F", label: "Reflow oven M2" },
  { id: "#B77C2", label: "Conveyor belt 4" },
  { id: "#C0FFE", label: "Curing kiln 1" },
]

export default function SearchInputDemo() {
  const [query, setQuery] = React.useState("")
  const matches = query
    ? RELAYS.filter(
        (item) =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.id.toLowerCase().includes(query.toLowerCase()),
      )
    : RELAYS

  return (
    <div className="grid w-full max-w-sm gap-2.5">
      <SearchInput
        value={query}
        onValueChange={setQuery}
        shortcut="/"
        placeholder="Search relays…"
        aria-label="Search relays"
      />
      <div className="flex items-center justify-between px-1 font-dotmatrix text-xs text-muted-foreground">
        <span>
          {matches.length} {matches.length === 1 ? "RESULT" : "RESULTS"}
        </span>
        {query ? <span>ESC TO CLEAR</span> : <span>TYPE TO FILTER</span>}
      </div>
    </div>
  )
}
