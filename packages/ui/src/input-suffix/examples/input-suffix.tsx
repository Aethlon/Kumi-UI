import * as React from "react"

import { Button } from "@kumi/ui/button"
import { InputSuffix } from "@kumi/ui/input-suffix"

function InputSuffixExample() {
  const [weight, setWeight] = React.useState("72.5")
  const [domain, setDomain] = React.useState("aethlon")
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <InputSuffix
        label="Body weight"
        hint="Recorded in kilograms"
        suffix="kg"
        value={weight}
        inputMode="decimal"
        onChange={(event) => setWeight(event.target.value)}
      />
      <InputSuffix
        label="Workspace domain"
        suffix={
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
            onClick={() => setDomain("")}
          >
            Clear
          </Button>
        }
        value={domain}
        onChange={(event) => setDomain(event.target.value)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"weight=" + (weight || "—") + " kg · " + (domain || "—") + ".kumi.app"}
      </p>
    </div>
  )
}

export { InputSuffixExample }
export default InputSuffixExample
