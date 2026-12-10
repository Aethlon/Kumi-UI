import * as React from "react"

import { SlashComposer } from "@kumi/ui/slash-composer"

export function SlashComposerExample() {
  const [text, setText] = React.useState("Meeting notes\n")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <SlashComposer label="Write with blocks" value={text} onValueChange={setText} />
      <SlashComposer label="Disabled" defaultValue="Locked draft" disabled />
    </div>
  )
}

export default SlashComposerExample
