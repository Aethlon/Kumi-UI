import * as React from "react"

import { MentionComposer } from "@kumi/ui/mention-composer"

export function MentionComposerExample() {
  const [text, setText] = React.useState("Update for the team: ")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <MentionComposer label="Write an update" value={text} onValueChange={setText} />
      <MentionComposer label="Disabled" defaultValue="Locked draft" disabled />
    </div>
  )
}

export default MentionComposerExample
