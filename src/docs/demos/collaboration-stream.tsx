import * as React from "react"

import {
  CollaborationStream,
  type CollaborationMessage,
} from "@/components/ui/collaboration-stream"

const INITIAL_MESSAGES: CollaborationMessage[] = [
  {
    id: "m1",
    from: "Researcher",
    to: "Planner",
    text: "Found three pricing pages using the old token scale. Sharing the audit list now.",
    files: ["pricing-audit.md"],
  },
  {
    id: "m2",
    from: "Planner",
    to: "Builder",
    text: "Handing off the settings refactor — panels consolidated, tokens mapped. Please wire the theme toggle next.",
    kind: "handoff",
    files: ["settings-plan.md", "token-map.json"],
  },
  {
    id: "m3",
    from: "Builder",
    to: "Reviewer",
    text: "Theme toggle is wired and persisted. Can you check the light-mode contrast on the muted rows?",
    kind: "question",
  },
  {
    id: "m4",
    from: "Reviewer",
    to: "Builder",
    text: "Contrast passes at 4.6:1. One nit: the active tab ring is clipped at small widths.",
  },
]

export default function CollaborationStreamDemo() {
  const [messages, setMessages] = React.useState(INITIAL_MESSAGES)

  return (
    <CollaborationStream
      messages={messages}
      onSend={(text) =>
        setMessages((current) => [
          ...current,
          { id: `m-${current.length + 1}`, from: "You", to: "Researcher", text },
        ])
      }
    />
  )
}
