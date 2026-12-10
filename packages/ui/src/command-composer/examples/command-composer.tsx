import * as React from "react"

import { CommandComposer } from "@kumi/ui/command-composer"

export function CommandComposerExample() {
  const [text, setText] = React.useState("Draft paragraph ")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <CommandComposer label="Run a command" value={text} onValueChange={setText} />
      <CommandComposer label="Disabled" defaultValue="Locked draft" disabled />
    </div>
  )
}

export default CommandComposerExample
