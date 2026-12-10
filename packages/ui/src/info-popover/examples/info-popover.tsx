"use client"

import * as React from "react"

import { InfoPopover } from "@kumi/ui/info-popover"

export function InfoPopoverExample() {
  const [note, setNote] = React.useState("Spec not opened yet.")

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-2">
        <p className="text-sm font-normal text-foreground">Telemetry lane</p>
        <InfoPopover
          variant="tinted"
          title="About this lane"
          description="Every run here streams live telemetry and keeps a rolling 24h window."
          meta="v2.4 · updated 08:42"
          triggerLabel="About the telemetry lane"
          dismissLabel="Dismiss lane information"
          actionLabel="Read spec"
          onAction={() => setNote("Spec opened — lane v2.4.")}
        />
      </div>
      <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">{note}</p>
    </div>
  )
}

export default InfoPopoverExample
