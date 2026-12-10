import * as React from "react"

import { MeasurementInput } from "@kumi/ui/measurement-input"

function MeasurementInputExample() {
  const [mass, setMass] = React.useState("72.5")
  const [massUnit, setMassUnit] = React.useState("kg")
  const [length, setLength] = React.useState("128")
  const [lengthUnit, setLengthUnit] = React.useState("cm")
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <MeasurementInput
        label="Mass"
        units={["kg", "g", "lb", "oz"]}
        value={mass}
        unit={massUnit}
        onValueChange={(value, unit) => {
          setMass(value)
          setMassUnit(unit)
        }}
        onUnitChange={setMassUnit}
      />
      <MeasurementInput
        label="Length"
        units={["mm", "cm", "m", "in", "ft"]}
        value={length}
        unit={lengthUnit}
        onValueChange={(value, unit) => {
          setLength(value)
          setLengthUnit(unit)
        }}
        onUnitChange={setLengthUnit}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"mass=" + (mass || "—") + " " + massUnit + " · length=" + (length || "—") + " " + lengthUnit}
      </p>
    </div>
  )
}

export { MeasurementInputExample }
export default MeasurementInputExample
