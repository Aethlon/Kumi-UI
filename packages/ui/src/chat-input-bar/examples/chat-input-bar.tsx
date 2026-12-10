import * as React from "react"

import { ChatInputBar } from "@kumi/ui/chat-input-bar"

export default function ChatInputBarExample() {
  const [last, setLast] = React.useState("Nothing sent yet")
  const [count, setCount] = React.useState(0)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <ChatInputBar
        placeholder="Message the room"
        onAttach={() => setLast("Attachment picker opened")}
        onSubmit={(value) => {
          setCount((prev) => prev + 1)
          setLast(`Sent: ${value}`)
        }}
      />
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {last} · {count} sent
      </p>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Type something and press Enter (or the send button). The bar clears
        after each send.
      </p>
    </div>
  )
}
