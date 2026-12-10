import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AddressInput, EMPTY_ADDRESS, isCompleteAddress, type AddressValue } from "@kumi/ui/address-input"

const PRESETS: Array<{ name: string; value: AddressValue }> = [
  { name: "London", value: { street: "14 Camden Yard", city: "London", region: "Greater London", postcode: "NW1 8QU" } },
  { name: "Austin", value: { street: "900 Trinity Street", city: "Austin", region: "TX", postcode: "78701" } },
]

export default function AddressInputExample() {
  const [value, setValue] = React.useState<AddressValue>(PRESETS[0].value)
  const [second, setSecond] = React.useState<AddressValue>(EMPTY_ADDRESS)

  return (
    <div className="grid w-full max-w-lg gap-5">
      <AddressInput label="Delivery address" value={value} onValueChange={setValue} />
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((preset) => (
          <Button key={preset.name} type="button" variant="secondary" size="sm" onClick={() => setValue(preset.value)}>
            {preset.name}
          </Button>
        ))}
        <Button type="button" variant="ghost" size="sm" onClick={() => setValue(EMPTY_ADDRESS)}>
          Clear
        </Button>
      </div>
      <AddressInput label="Billing address" value={second} onValueChange={setSecond} />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PRIMARY / {isCompleteAddress(value) ? `${value.city.toUpperCase()} ${value.postcode.toUpperCase()}` : "INCOMPLETE"} · BILLING /{" "}
        {isCompleteAddress(second) ? second.city.toUpperCase() : "EMPTY"}
      </p>
    </div>
  )
}
