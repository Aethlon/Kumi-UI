import * as React from "react"

import { SearchField } from "@kumi/ui/search-field"

export default function SearchFieldDemo() {
  const [query, setQuery] = React.useState("")
  const [submitted, setSubmitted] = React.useState("—")
  return (
    <div className="grid w-full max-w-sm gap-6">
      <SearchField label="Search docs" shortcut="Ctrl K" hint="Enter searches, Escape clears." value={query} onValueChange={setQuery} onSearch={setSubmitted} />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        QUERY {query || "EMPTY"} · LAST SEARCH {submitted}
      </p>
      <SearchField label="Filter rows" defaultValue="active" error="That filter is not available here." />
      <SearchField label="Locked search" defaultValue="archived" disabled />
    </div>
  )
}
