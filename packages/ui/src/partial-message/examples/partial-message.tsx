import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PartialMessage } from "@kumi/ui/partial-message"

const CHUNKS = ["I found ", "three matching ", "files in the ", "workspace and ", "queued a diff."]

export function PartialMessageExample() {
  const [count, setCount] = React.useState(2)
  const text = CHUNKS.slice(0, count).join("")
  const progress = Math.round((count / CHUNKS.length) * 100)
  const complete = count >= CHUNKS.length

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <PartialMessage
        text={text}
        progress={progress}
        label={complete ? "Stream stalled — showing what arrived" : "Still sending…"}
        showCursor={!complete}
      />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          disabled={complete}
          onClick={() => setCount((value) => Math.min(CHUNKS.length, value + 1))}
        >
          Add chunk
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setCount(1)}>
          Reset draft
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground">{progress}% received</span>
      </div>
    </div>
  )
}

export default PartialMessageExample
