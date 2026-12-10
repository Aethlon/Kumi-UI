import * as React from "react"

import { ConversationSearch, type ConversationSearchItem } from "@kumi/ui/conversation-search"

const CONVERSATIONS: ConversationSearchItem[] = [
  { id: "c1", title: "Launch planning", preview: "Priya: Cutover is Friday 16:00 UTC", meta: "08:42", unread: 3 },
  { id: "c2", title: "Design review", preview: "Marcus shared the new onboarding mock", meta: "TUE" },
  { id: "c3", title: "Docs helpers", preview: "Agent: staging resets nightly at 03:00 UTC", meta: "07:15", unread: 12 },
]

export function ConversationSearchExample() {
  const [opened, setOpened] = React.useState<string>("No conversation opened yet")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <ConversationSearch
        conversations={CONVERSATIONS}
        onSelect={(conversation) => setOpened(`Opened: ${conversation.title}`)}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {opened}
      </p>
    </div>
  )
}

export default ConversationSearchExample
