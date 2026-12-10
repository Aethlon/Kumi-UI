import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PinInput } from "@kumi/ui/pin-input"

function PinInputExample() {
  const [pin, setPin] = React.useState("")
  const [masked, setMasked] = React.useState(false)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <PinInput label="Device PIN" hint="Four digits. Paste fills every box." value={pin} onChange={setPin} mask={masked} autoFocus />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={() => setPin("4829")}>
          Fill sample PIN
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-pressed={masked}
          onClick={() => setMasked((current) => !current)}
        >
          {masked ? "Show digits" : "Mask digits"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setPin("")}>
          Clear
        </Button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"pin_length=" + pin.length}
      </p>
    </div>
  )
}

export { PinInputExample }
export default PinInputExample
