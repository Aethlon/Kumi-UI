import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TerminalPane, type TerminalPaneLine } from "@kumi/ui/terminal-pane"

export default function TerminalPaneExample() {
  const [lines, setLines] = React.useState<TerminalPaneLine[]>([
    { type: "command", text: "npm run dev" },
    { type: "output", text: "ready in 412ms — http://localhost:3000" },
  ])

  function run(command: string) {
    setLines((prev) => [
      ...prev,
      { type: "command", text: command },
      { type: "output", text: "ran: " + command },
    ])
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <TerminalPane lines={lines} promptContext="jenit@kumi ~/grid" onSubmit={run} />
      <Button
        type="button"
        size="sm"
        variant="ghost"
        onClick={() => setLines([])}
        className="min-h-9 self-start sm:min-h-7"
      >
        Clear output
      </Button>
    </div>
  )
}
