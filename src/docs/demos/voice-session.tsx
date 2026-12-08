import * as React from "react"

import { VoiceSession } from "@/components/ui/voice-session"

export default function VoiceSessionDemo() {
  const [live, setLive] = React.useState(true)

  return (
    <VoiceSession
      active={live}
      onEnd={() => setLive(false)}
      latency={{ asr: 84, llm: 212, tts: 96 }}
      transcript={[
        {
          speaker: "user",
          text: "Summarize the relay logs from this morning and flag anything that changed.",
          time: "00:12",
        },
        {
          speaker: "agent",
          text: "Heartbeat interval moved from 30s to 45s in relay-42. Everything else matches yesterday.",
          time: "00:19",
        },
        {
          speaker: "user",
          text: "Draft the reply, but keep it under three sentences.",
          time: "00:27",
        },
        {
          speaker: "agent",
          text: "Draft is ready in your inbox — one line on the interval change, nothing else touched.",
          time: "00:33",
        },
      ]}
    />
  )
}
