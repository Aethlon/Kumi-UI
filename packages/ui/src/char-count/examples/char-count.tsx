import * as React from "react"

import { Button } from "@kumi/ui/button"
import { CharCount } from "@kumi/ui/char-count"

export function CharCountExample() {
  const [text, setText] = React.useState("Ship the weekly digest at nine.")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <CharCount value={text} onChange={setText} maxLength={280} label="Message" />
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setText("Short note")}>
          Reset short
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => setText("x".repeat(295))}
        >
          Push over limit
        </Button>
      </div>
      <CharCount showInput={false} count={text.length} maxLength={280} variant="quiet" size="sm" />
      <p className="text-sm font-normal text-muted-foreground">
        Readout-only mode mirrors the same count without rendering a second field.
      </p>
    </div>
  )
}

export default CharCountExample
