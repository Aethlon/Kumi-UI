import * as React from "react"

import { MaskedInput } from "@kumi/ui/masked-input"

function MaskedInputExample() {
  const [expiry, setExpiry] = React.useState("")
  const [raw, setRaw] = React.useState("")
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <MaskedInput
        label="Expiry date"
        mask="##/##/####"
        hint="Type digits only — separators are added for you"
        onValueChange={(formatted, unmasked) => {
          setExpiry(formatted)
          setRaw(unmasked)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"value=" + (expiry || "—") + " · raw=" + (raw || "—")}
      </p>
    </div>
  )
}

export { MaskedInputExample }
export default MaskedInputExample
