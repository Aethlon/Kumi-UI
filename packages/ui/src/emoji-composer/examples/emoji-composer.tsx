import * as React from "react"

import { EmojiComposer } from "@kumi/ui/emoji-composer"

export function EmojiComposerExample() {
  const [text, setText] = React.useState("Great work team ")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <EmojiComposer label="Add emoji" value={text} onValueChange={setText} />
      <EmojiComposer label="Disabled" defaultValue="Locked draft" disabled />
    </div>
  )
}

export default EmojiComposerExample
