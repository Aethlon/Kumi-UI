import * as React from "react"

import { FormattedInput } from "@kumi/ui/formatted-input"

function formatSku(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 9)
  return cleaned.replace(/(.{3})(?=.)/g, "$1-")
}

function FormattedInputExample() {
  const [sku, setSku] = React.useState("")
  const [raw, setRaw] = React.useState("")
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <FormattedInput
        label="SKU"
        hint="Letters and digits, grouped in threes"
        format={formatSku}
        parse={(formatted) => formatted.replace(/-/g, "")}
        suffix="NEW"
        onValueChange={(formatted, unformatted) => {
          setSku(formatted)
          setRaw(unformatted)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"sku=" + (sku || "—") + " · raw=" + (raw || "—")}
      </p>
    </div>
  )
}

export { FormattedInputExample }
export default FormattedInputExample
