import * as React from "react"

import { Button } from "@kumi/ui/button"
import { GroupChat, type GroupChatMember } from "@kumi/ui/group-chat"

const MEMBERS: GroupChatMember[] = [
  { name: "Miko Tanaka", tone: "sky" },
  { name: "Keropunk", tone: "emerald" },
  { name: "Yuki Oni", tone: "rose" },
  { name: "Ada Lovelace", tone: "amber" },
  { name: "Grace Hopper", tone: "violet" },
  { name: "Alan Turing", tone: "brand" },
]

export default function GroupChatExample() {
  const [unread, setUnread] = React.useState(3)
  const [lastAction, setLastAction] = React.useState("No actions yet")

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Group chat options">
        <Button type="button" size="sm" variant="secondary" className="min-h-9 sm:min-h-7" onClick={() => setUnread((value) => value + 1)}>
          Add unread
        </Button>
        <Button type="button" size="sm" variant="secondary" className="min-h-9 sm:min-h-7" onClick={() => setUnread(0)}>
          Clear unread
        </Button>
      </div>
      <GroupChat
        name="Design crit"
        topic="Daily critiques and launch prep"
        members={MEMBERS}
        memberCount={48}
        onlineCount={12}
        unreadCount={unread}
        onMembers={() => setLastAction("Members opened")}
        onSettings={() => setLastAction("Settings opened")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {lastAction} - {unread} unread
      </p>
    </div>
  )
}
