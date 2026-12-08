import { useState } from "react"

import { SendButton } from "@/components/ui/send-button"

export default function SendButtonDemo() {
  const [streaming, setStreaming] = useState(false)
  return (
    <div className="flex items-center gap-3">
      <SendButton onSend={() => setStreaming(true)} />
      <SendButton state="stop" onStop={() => setStreaming(false)} />
      <span className="font-dotmatrix text-xs text-muted-foreground">
        {streaming ? "STREAMING" : "IDLE"}
      </span>
    </div>
  )
}
