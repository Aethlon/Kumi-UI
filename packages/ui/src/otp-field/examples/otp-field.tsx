import * as React from "react"

import { Button } from "@kumi/ui/button"
import { OtpField } from "@kumi/ui/otp-field"

function OtpFieldExample() {
  const [code, setCode] = React.useState("")
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <OtpField label="One-time code" hint="We sent a 6-character code to your inbox" value={code} onChange={setCode} autoFocus />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={() => setCode("KM4829")}>
          Fill sample code
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setCode("")}>
          Clear
        </Button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"code=" + (code || "—")}
      </p>
    </div>
  )
}

export { OtpFieldExample }
export default OtpFieldExample
