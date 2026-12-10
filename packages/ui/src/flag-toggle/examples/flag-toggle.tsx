import * as React from "react"

import { FlagToggle } from "@kumi/ui/flag-toggle"

function FlagToggleExample() {
  const [on, setOn] = React.useState(false)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FlagToggle
        label="New checkout flow"
        flagKey="flags/checkout.v2"
        description="Two-step payment for returning users"
        environment="production"
        checked={on}
        onCheckedChange={setOn}
      />
      <FlagToggle
        label="Beta search ranking"
        flagKey="flags/search.beta"
        description="Locked by the growth team"
        environment="staging"
        defaultChecked
        disabled
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        CHECKOUT.V2 / {on ? "ON" : "OFF"}
      </p>
    </div>
  )
}

export { FlagToggleExample }
export default FlagToggleExample
