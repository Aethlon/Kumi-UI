import * as React from "react"

import { SignaturePad } from "@kumi/ui/signature-pad"
import { Button } from "@kumi/ui/button"

export default function SignaturePadExample() {
  const [disabled, setDisabled] = React.useState(false)
  const [count, setCount] = React.useState(0)

  return (
    <div className="grid w-full max-w-xl gap-3">
      <SignaturePad disabled={disabled} onStrokeCountChange={setCount} />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={disabled}
          onClick={() => setDisabled((value) => !value)}
        >
          {disabled ? "Enable pad" : "Disable pad"}
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {count} {count === 1 ? "stroke" : "strokes"} captured
        </span>
      </div>
    </div>
  )
}
