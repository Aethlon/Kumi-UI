import * as React from "react"

import { Button } from "@/components/ui/button"
import { EphemeralMessage } from "@/components/ui/ephemeral-message"

export default function EphemeralMessageDemo() {
  const [round, setRound] = React.useState(0)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <p className="text-sm font-normal text-foreground">
        The deploy finished and the preview is live.
      </p>
      <EphemeralMessage key={round} durationMs={4000}>
        Link copied — preview-kumi.app/ship-24
      </EphemeralMessage>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setRound((value) => value + 1)}
        className="w-fit"
      >
        Show again
      </Button>
    </div>
  )
}
