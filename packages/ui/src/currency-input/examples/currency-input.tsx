import * as React from "react"

import { CurrencyInput } from "@kumi/ui/currency-input"

export default function CurrencyInputDemo() {
  const [amount, setAmount] = React.useState<number | null>(1234.5)
  return (
    <div className="grid w-full max-w-sm gap-6">
      <CurrencyInput label="Budget" currency="USD" hint="Formatted on blur; commits as a number." value={amount} onValueChange={setAmount} />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        COMMITTED {amount === null ? "—" : "$" + amount.toFixed(2)}
      </p>
      <CurrencyInput label="Cap" defaultValue={500} max={100} error="Maximum is $100.00." />
      <CurrencyInput label="Locked amount" defaultValue={42} disabled />
    </div>
  )
}
