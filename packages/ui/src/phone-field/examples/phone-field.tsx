import * as React from "react"

import { PhoneField, formatPhoneNumber, type PhoneFieldValue } from "@kumi/ui/phone-field"

export default function PhoneFieldExample() {
  const [value, setValue] = React.useState<PhoneFieldValue>({
    countryCode: "US",
    dialCode: "+1",
    number: "4155552671",
  })
  const [second, setSecond] = React.useState<PhoneFieldValue>({
    countryCode: "IN",
    dialCode: "+91",
    number: "",
  })

  return (
    <div className="grid w-full max-w-sm gap-5">
      <PhoneField label="Mobile phone" value={value} onValueChange={setValue} />
      <PhoneField label="Alternate phone" value={second} onValueChange={setSecond} />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PRIMARY / {value.dialCode} {formatPhoneNumber(value.number) || "—"} · SECOND / {second.dialCode}{" "}
        {formatPhoneNumber(second.number) || "—"}
      </p>
    </div>
  )
}
