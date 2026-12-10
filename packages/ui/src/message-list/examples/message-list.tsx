import * as React from "react"

import { Button } from "@kumi/ui/button"
import { MessageList } from "@kumi/ui/message-list"
import { UserMessage } from "@kumi/ui/user-message"

export default function MessageListExample() {
  const [messages, setMessages] = React.useState(["First turn in the room."])

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <div className="flex h-64 flex-col">
        <MessageList variant="framed" className="min-h-0 flex-1">
          {messages.map((text, index) => (
            <UserMessage key={`${text}-${index}`} time="08:42">
              {text}
            </UserMessage>
          ))}
        </MessageList>
      </div>
      <div className="flex items-center justify-between gap-3 px-1">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() =>
            setMessages((prev) => [...prev, `Message ${prev.length + 1} appended.`])
          }
        >
          Add message
        </Button>
        <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {messages.length} in list
        </span>
      </div>
    </div>
  )
}
