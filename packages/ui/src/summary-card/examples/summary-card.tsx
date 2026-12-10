import * as React from "react"

import { SummaryCard } from "@kumi/ui/summary-card"

export default function SummaryCardExample() {
  const [expanded, setExpanded] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <SummaryCard
        title="Q3 in brief"
        summary="A steadier quarter: core revenue grew, churn eased, and two enterprise closes slipped into Q4."
        bullets={[
          "Revenue grew 8% quarter over quarter.",
          "Churn fell to 1.9%, the lowest this year.",
          "Two enterprise deals slipped into Q4.",
          "Support backlog cleared ahead of the pricing change.",
          "Hiring freezes until March.",
        ]}
        meta="Finance · 08:42"
        onExpandedChange={setExpanded}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {expanded ? "Expanded — all points visible" : "Collapsed — lead points only"}
      </p>
    </div>
  )
}
