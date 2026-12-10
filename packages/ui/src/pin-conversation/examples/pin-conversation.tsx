import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PinConversation } from "@kumi/ui/pin-conversation"

export default function PinConversationExample() {
  const [pinned, setPinned] = React.useState(false)
  const [showBadge, setShowBadge] = React.useState(true)

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pin options">
        <Button
          type="button"
          size="sm"
          variant={showBadge ? "default" : "secondary"}
          aria-pressed={showBadge}
          className="min-h-9 sm:min-h-7"
          onClick={() => setShowBadge((value) => !value)}
        >
          {showBadge ? "Badge on" : "Badge off"}
        </Button>
      </div>
      <PinConversation
        conversationName="Design crit"
        pinned={pinned}
        onPinnedChange={setPinned}
        showBadge={showBadge}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {pinned ? "Pinned to top" : "Not pinned"}
      </p>
    </div>
  )
}
