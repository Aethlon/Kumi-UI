import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ChatFooter } from "@kumi/ui/chat-footer"
import { Input } from "@kumi/ui/input"

export default function ChatFooterExample() {
  const [sent, setSent] = React.useState(false)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/35">
        <ChatFooter hint="Enter to send · Shift+Enter for a new line">
          <Input aria-label="Message" placeholder="Message the room" className="flex-1" />
          <Button type="button" size="sm" onClick={() => setSent(true)}>
            Send
          </Button>
        </ChatFooter>
      </div>
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {sent ? "sent · just now" : "not sent yet"}
      </p>
    </div>
  )
}
