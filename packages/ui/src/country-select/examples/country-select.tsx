import * as React from "react"

import { CountrySelect } from "@kumi/ui/country-select"

export default function CountrySelectExample() {
  const [value, setValue] = React.useState<string | null>("IN")
  const [second, setSecond] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-sm gap-5">
      <CountrySelect
        label="Billing country"
        value={value}
        onValueChange={setValue}
      />
      <CountrySelect
        label="Secondary country"
        placeholder="Pick one"
        value={second}
        onValueChange={setSecond}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PRIMARY / {(value ?? "NONE").toUpperCase()} · SECOND / {(second ?? "NONE").toUpperCase()}
      </p>
    </div>
  )
}
