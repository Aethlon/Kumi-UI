import * as React from "react"

import { LinkComposer } from "@kumi/ui/link-composer"

export function LinkComposerExample() {
  const [text, setText] = React.useState("See the ")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <LinkComposer label="Insert a link" value={text} onValueChange={setText} />
      <LinkComposer label="Disabled" defaultValue="Locked draft" defaultUrl="https://example.com" disabled />
    </div>
  )
}

export default LinkComposerExample
