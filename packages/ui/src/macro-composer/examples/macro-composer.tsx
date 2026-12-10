import * as React from "react"

import { MacroComposer } from "@kumi/ui/macro-composer"

export function MacroComposerExample() {
  const [text, setText] = React.useState("Team update\n")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <MacroComposer label="Run a macro" value={text} onValueChange={setText} />
      <MacroComposer label="Disabled" defaultValue="Locked draft" disabled />
    </div>
  )
}

export default MacroComposerExample
