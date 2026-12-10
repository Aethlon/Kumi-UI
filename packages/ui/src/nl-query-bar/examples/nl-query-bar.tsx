import { useState } from "react"

import { NlQueryBar } from "@kumi/ui/nl-query-bar"

export default function NlQueryBarDemo() {
  const [resultCount, setResultCount] = useState<number | undefined>(undefined)

  return (
    <div className="w-full max-w-md">
      <NlQueryBar
        suggestions={[
          "Revenue by quarter",
          "Churn by segment",
          "Active users this month",
        ]}
        resultCount={resultCount}
        onAsk={(query) => {
          const lower = query.toLowerCase()
          setResultCount(
            lower.includes("revenue")
              ? 128
              : lower.includes("churn")
                ? 37
                : lower.includes("user")
                  ? 84
                  : 42,
          )
        }}
      />
    </div>
  )
}
