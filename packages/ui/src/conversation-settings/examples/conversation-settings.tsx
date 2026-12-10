import * as React from "react"

import {
  ConversationSettings,
  type ConversationVisibility,
  type MessageRetention,
} from "@kumi/ui/conversation-settings"

export default function ConversationSettingsExample() {
  const [pinned, setPinned] = React.useState(false)
  const [starred, setStarred] = React.useState(true)
  const [muted, setMuted] = React.useState(false)
  const [archived, setArchived] = React.useState(false)
  const [visibility, setVisibility] = React.useState<ConversationVisibility>("private")
  const [retention, setRetention] = React.useState<MessageRetention>("forever")

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <ConversationSettings
        pinned={pinned}
        onPinnedChange={setPinned}
        starred={starred}
        onStarredChange={setStarred}
        muted={muted}
        onMutedChange={setMuted}
        archived={archived}
        onArchivedChange={setArchived}
        visibility={visibility}
        onVisibilityChange={setVisibility}
        retention={retention}
        onRetentionChange={setRetention}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {visibility} - keeps messages {retention === "forever" ? "forever" : retention.replace("days", " days")}
      </p>
    </div>
  )
}
