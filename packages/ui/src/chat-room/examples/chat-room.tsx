import * as React from "react"

import { AssistantMessage } from "@kumi/ui/assistant-message"
import { ChatRoom } from "@kumi/ui/chat-room"
import { SystemMessage } from "@kumi/ui/system-message"
import { UserMessage } from "@kumi/ui/user-message"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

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

/* Deterministic script the loop plays back: each step appends one scripted
   turn, then the cycle resets to the seed conversation. */
const SCRIPT = ["Standup moved to 9", "Pin the heartbeat doc please"] as const

export default function ChatRoomExample() {
  const [messages, setMessages] = React.useState<RoomMessage[]>(SEED)
  const idRef = React.useRef(2)
  const indexRef = React.useRef(0)

  function appendPair(text: string) {
    idRef.current += 1
    const userId = idRef.current
    idRef.current += 1
    const assistantId = idRef.current
    setMessages((prev) => [
      ...prev,
      { id: userId, role: "user", text, time: "08:44" },
      {
        id: assistantId,
        role: "assistant",
        text: `Got it — noted: ${text}`,
        time: "08:44",
      },
    ])
  }

  const loop = useLivingLoop(() => {
    indexRef.current += 1
    if (indexRef.current > SCRIPT.length) {
      indexRef.current = 0
      setMessages(SEED)
      return
    }
    appendPair(SCRIPT[indexRef.current - 1])
  })

  function handleSend(text: string) {
    loop.handOver()
    appendPair(text)
  }

  return (
    <div {...loop.loopProps} className="h-[26rem] w-full min-w-0 max-w-md">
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
