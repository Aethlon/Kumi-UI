import * as React from "react"

import { Button } from "@kumi/ui/button"
import { OutputPane, type OutputPaneLine } from "@kumi/ui/output-pane"

const INITIAL: OutputPaneLine[] = [
  { text: "$ npm run build", tone: "muted" },
  { text: "compiled 128 modules in 1.2s", tone: "success" },
  { text: "warning: large chunk (312 kB)", tone: "default" },
]

export default function OutputPaneExample() {
  const [lines, setLines] = React.useState<OutputPaneLine[]>(INITIAL)
  const [counter, setCounter] = React.useState(0)

  function addLine() {
    setCounter((value) => value + 1)
    setLines((prev) => [...prev, { text: "still building… step " + (counter + 1), tone: counter % 3 === 2 ? "error" : "default" }])
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <OutputPane title="stdout" lines={lines} onClear={() => setLines([])} />
      <Button type="button" size="sm" variant="secondary" onClick={addLine} className="min-h-9 self-start sm:min-h-7">
        Append line
      </Button>
    </div>
  )
}
