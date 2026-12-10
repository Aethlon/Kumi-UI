import * as React from "react"

import { EditableValue } from "@kumi/ui/editable-value"

function EditableValueExample() {
  const [tokens, setTokens] = React.useState("128000")
  const [budget, setBudget] = React.useState("84.5")
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <EditableValue value={tokens} suffix="tokens" onSave={setTokens} ariaLabel="Edit token budget" />
      <EditableValue value={budget} suffix="%" onSave={setBudget} ariaLabel="Edit utilization percent" />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"tokens=" + (tokens || "—") + " · budget=" + (budget || "—") + "%"}
      </p>
    </div>
  )
}

export { EditableValueExample }
export default EditableValueExample
