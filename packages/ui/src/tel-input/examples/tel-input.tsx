import * as React from "react"

import { TelInput } from "@kumi/ui/tel-input"

export default function TelInputDemo() {
  const [value, setValue] = React.useState("+1 555 000 1234")
  const digits = value.replace(/\D/g, "").length
  return (
    <div className="grid w-full max-w-sm gap-6">
      <TelInput label="Phone" required hint="Include the country code." value={value} onValueChange={setValue} />
      <p className="font-dotmatrix text-xs text-muted-foreground">{digits} DIGITS · E.164 ≤ 15</p>
      <TelInput label="Mobile" defaultValue="555-12" error="Enter 7 to 15 digits, including the country code." />
      <TelInput label="Desk phone" defaultValue="+44 20 7946 0958" disabled />
    </div>
  )
}
