import { useState } from "react"

import { MessageEditor } from "@/components/ui/message-editor"

export default function MessageEditorDemo() {
  const [text, setText] = useState("Make the settings page more minimal using our design system.")
  return (
    <div className="grid max-w-md gap-3">
      <MessageEditor initialValue={text} onSave={setText} onCancel={() => undefined} />
      <p className="font-dotmatrix text-xs text-muted-foreground">SAVED / {text.length} CHARS</p>
    </div>
  )
}
