import * as React from "react"

import { EmojiSelector } from "@kumi/ui/emoji-selector"
import { Badge } from "@kumi/ui/badge"

export default function EmojiSelectorDemo() {
  const [emoji, setEmoji] = React.useState("🚀")
  return (
    <div className="grid w-full max-w-md gap-3">
      <EmojiSelector label="Reaction" value={emoji} onValueChange={setEmoji} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {emoji}
        </Badge>
      </p>
      <EmojiSelector label="Disabled" defaultValue="🎉" disabled />
    </div>
  )
}
