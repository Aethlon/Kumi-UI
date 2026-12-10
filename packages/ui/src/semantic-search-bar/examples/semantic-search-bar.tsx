import { useState } from "react"

import { SemanticSearchBar } from "@kumi/ui/semantic-search-bar"

export default function SemanticSearchBarDemo() {
  const [activeFilters, setActiveFilters] = useState<string[]>(["Docs"])
  const [resultCount, setResultCount] = useState<number | undefined>(undefined)

  return (
    <div className="w-full max-w-md">
      <SemanticSearchBar
        filters={["Docs", "PDFs", "Tickets", "Web"]}
        activeFilters={activeFilters}
        onFiltersChange={setActiveFilters}
        resultCount={resultCount}
        onSearch={(query, filters) => {
          setResultCount(
            query.toLowerCase().includes("invoice") ? 56 : 96 + filters.length * 12,
          )
        }}
      />
    </div>
  )
}
