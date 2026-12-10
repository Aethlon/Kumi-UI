import * as React from "react"

import { FeatureFlagCard } from "@kumi/ui/feature-flag-card"

function FeatureFlagCardExample() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FeatureFlagCard
        onEnvironmentChange={(entry, enabled) => setLast(`${entry.env}=${enabled ? "on" : "off"}`)}
        onEnabledChange={(enabled) => setLast(enabled ? "master=on" : "master=off")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { FeatureFlagCardExample }
export default FeatureFlagCardExample
