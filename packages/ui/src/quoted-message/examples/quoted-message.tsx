import * as React from "react"

import { QuotedMessage } from "@kumi/ui/quoted-message"

export default function QuotedMessageExample() {
  const [jumps, setJumps] = React.useState(0)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <QuotedMessage sender="You" time="09:14" avatarLabel="YO" quotedAuthor="Mira" quotedTime="09:10"
        quotedText="The relay dropped the last packet, so the board is stale."
        onJump={() => setJumps((n) => n + 1)}>
        Re-sent it — the board should refresh in a second.
      </QuotedMessage>
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">jumps: {String(jumps).padStart(2, "0")}</span>
    </div>
  )
}
