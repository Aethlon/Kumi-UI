import { useState } from "react"

import { EmojiPicker } from "@kumi/ui/emoji-picker"

export default function EmojiPickerDemo() {
  const [last, setLast] = useState<string>("")
  return (
    <div className="flex flex-wrap items-center gap-3">
      <EmojiPicker onSelect={setLast} />
      <span aria-hidden className="text-xl">
        {last || "🙂"}
      </span>
      <span className="font-dotmatrix text-xs text-muted-foreground">
        {last ? `SELECTED ${last}` : "NO SELECTION"}
      </span>
    </div>
  )
}
