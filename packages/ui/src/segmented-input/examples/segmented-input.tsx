import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SegmentedInput } from "@kumi/ui/segmented-input"

function SegmentedInputExample() {
  const [code, setCode] = React.useState("")
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <SegmentedInput
        label="License key"
        hint="Paste a full key or type it box by box"
        length={8}
        groupSize={4}
        value={code}
        onChange={setCode}
      />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={() => setCode("KM42QX7P")}>
          Fill sample key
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

export { SegmentedInputExample }
export default SegmentedInputExample
