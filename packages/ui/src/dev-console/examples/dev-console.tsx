import * as React from "react"

import { DevConsole } from "@kumi/ui/dev-console"

export default function DevConsoleDemo() {
  const [lines, setLines] = React.useState([
    { id: "1", text: "session started on :5173", tone: "success" as const, time: "08:42:01" },
  ])
  return (
    <div className="flex w-full max-w-2xl flex-col gap-2">
      <DevConsole
        title="Dev Console"
        lines={lines}
        onClear={() => setLines([])}
        onCommand={(cmd) => {
          if (cmd === "status") return [{ id: "s1", text: "ok — 0 errors, 2 warnings", tone: "success" as const }]
          if (cmd === "help") return "commands: status · help · clear"
          return `no handler for "${cmd}" yet`
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">CONTROLLED LINES · TYPE status AND PRESS RUN</p>
    </div>
  )
}
