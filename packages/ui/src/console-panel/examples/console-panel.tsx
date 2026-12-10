import * as React from "react"

import { ConsolePanel, type ConsolePanelLine } from "@kumi/ui/console-panel"

const INITIAL: ConsolePanelLine[] = [
  { type: "command", text: "npm run dev" },
  { type: "output", text: "ready in 412ms — http://localhost:3000" },
]

export default function ConsolePanelExample() {
  const [lines, setLines] = React.useState<ConsolePanelLine[]>(INITIAL)

  function run(input: string) {
    if (input === "clear") {
      setLines([])
      return
    }
    const known = input === "help" || input === "status"
    setLines((prev) => [
      ...prev,
      { type: "command", text: input },
      known
        ? { type: "output", text: input === "help" ? "commands: help, status, clear" : "dev server running on :3000" }
        : { type: "error", text: "unknown command: " + input },
    ])
  }

  return (
    <div className="w-full max-w-xl">
      <ConsolePanel lines={lines} promptContext="kumi" onSubmit={run} onClear={() => setLines([])} />
    </div>
  )
}
