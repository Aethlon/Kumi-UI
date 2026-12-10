import * as React from "react"

import { AssistantMessage } from "@kumi/ui/assistant-message"
import { ChatRoom } from "@kumi/ui/chat-room"
import { SystemMessage } from "@kumi/ui/system-message"
import { UserMessage } from "@kumi/ui/user-message"

interface RoomMessage {
  id: number
  role: "user" | "assistant"
  text: string
  time: string
}

const SEED: RoomMessage[] = [
  {
    id: 1,
    role: "assistant",
    text: "Indexed the telemetry handbook — 128 chunks scored.",
    time: "08:41",
  },
  {
    id: 2,
    role: "user",
    text: "Ship the top 10 to the console.",
    time: "08:42",
  },
]

export default function ChatRoomExample() {
  const [messages, setMessages] = React.useState<RoomMessage[]>(SEED)

  function handleSend(text: string) {
    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, role: "user", text, time: "08:44" },
      {
        id: prev.length + 2,
        role: "assistant",
        text: `Got it — noted: ${text}`,
        time: "08:44",
      },
    ])
  }

  return (
    <div className="h-[26rem] w-full min-w-0 max-w-md">
      <ChatRoom
        title="Design ops"
        subtitle="4 members"
        presence="online"
        initials="DO"
        inputPlaceholder="Message the room"
        footerHint="Enter to send"
        onSend={handleSend}
      >
        <SystemMessage>Channel created · 4 members joined</SystemMessage>
        {messages.map((message) =>
          message.role === "user" ? (
            <UserMessage key={message.id} time={message.time} status="read">
              {message.text}
            </UserMessage>
          ) : (
            <AssistantMessage key={message.id} time={message.time}>
              {message.text}
            </AssistantMessage>
          ),
        )}
      </ChatRoom>
    </div>
  )
}
