import * as React from "react"

import { ShareMenu } from "@kumi/ui/share-menu"

export default function ShareMenuDemo() {
  const [channel, setChannel] = React.useState("none")

  return (
    <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
      <ShareMenu shareUrl="https://kumi.example/share/relay-0420" onSelect={(id) => setChannel(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        CHANNEL / {channel.toUpperCase()}
      </p>
    </div>
  )
}
