import * as React from "react"

import { DecisionCardPro } from "@kumi/ui/decision-card-pro"
import { Button } from "@kumi/ui/button"

export function DecisionCardProExample() {
  const [showAlternatives, setShowAlternatives] = React.useState(false)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <DecisionCardPro
        key={showAlternatives ? "open" : "closed"}
        title="Where should retention purges run?"
        chosen="Run purges in-region on the existing scheduler, gated by the legal-hold flag."
        rationale="Keeps data residency simple and reuses the hold check every job already performs. A dedicated service can follow once purge volume grows."
        alternatives={[
          { id: "a1", label: "Dedicated purge service", tradeoff: "Cleaner isolation and independent scaling, but a new service to operate and secure." },
          { id: "a2", label: "Existing scheduler, in-region", tradeoff: "Less isolation; fastest safe path using the current hold flag.", chosen: true },
          { id: "a3", label: "Vendor purge API", tradeoff: "Least operational work, but residency depends on the vendor’s regions." },
        ]}
        consequences={[
          "Purge job owners add hold checks to their runbooks",
          "Revisit when daily purge volume exceeds 1M rows",
        ]}
        owner={{ name: "Mara Jensen", role: "Data steward" }}
        decidedAt="2026-09-14"
        status="implemented"
        defaultAlternativesOpen={showAlternatives}
      />
      <Button
        type="button"
        size="sm"
        variant="secondary"
        aria-pressed={showAlternatives}
        onClick={() => setShowAlternatives((prev) => !prev)}
        className="w-fit"
      >
        {showAlternatives ? "Collapse alternatives" : "Expand alternatives"}
      </Button>
    </div>
  )
}

export default DecisionCardProExample
