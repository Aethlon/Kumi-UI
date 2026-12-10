import * as React from "react"
import { MagnifyingGlass, Phone, VideoCamera } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { ChatHeader, type ChatPresence } from "@kumi/ui/chat-header"
import { IconButton } from "@kumi/ui/icon-button"

const PRESENCES: ChatPresence[] = ["online", "away", "busy", "offline"]

export default function ChatHeaderExample() {
  const [presence, setPresence] = React.useState<ChatPresence>("online")
  const [last, setLast] = React.useState("")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/35">
        <ChatHeader
          title="Design ops"
          subtitle="4 members"
          presence={presence}
          onBack={() => setLast("Back tapped")}
          actions={
            <>
              <IconButton label="Voice call" variant="ghost" size="icon-sm" icon={<Phone size={16} weight="light" />} onClick={() => setLast("Voice call")} />
              <IconButton label="Video call" variant="ghost" size="icon-sm" icon={<VideoCamera size={16} weight="light" />} onClick={() => setLast("Video call")} />
              <IconButton label="Search in conversation" variant="ghost" size="icon-sm" icon={<MagnifyingGlass size={16} weight="light" />} onClick={() => setLast("Search")} />
            </>
          }
        />
      </div>
      <div className="flex flex-wrap items-center gap-1.5 px-1" role="group" aria-label="Presence">
        {PRESENCES.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={value === presence ? "secondary" : "ghost"}
            aria-pressed={value === presence}
            onClick={() => setPresence(value)}
          >
            {value}
          </Button>
        ))}
      </div>
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {last || `presence · ${presence}`}
      </p>
    </div>
  )
}
