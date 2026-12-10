import * as React from "react"

import { QuantityStepper } from "../quantity-stepper"

export default function QuantityStepperExample() {
  const [quantity, setQuantity] = React.useState(2)
  return (
    <div className="grid gap-3">
      <QuantityStepper label="Seats" value={quantity} min={1} max={12} onValueChange={setQuantity} />
      <p className="font-dotmatrix text-xs text-muted-foreground">QUANTITY: {quantity}</p>
    </div>
  )
}
