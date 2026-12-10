import * as React from "react"

import { ScheduleSend, type SchedulePresetId } from "@kumi/ui/schedule-send"

export function ScheduleSendExample() {
  const [when, setWhen] = React.useState<Date | null>(null)
  const [preset, setPreset] = React.useState<SchedulePresetId>("now")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-normal text-muted-foreground">Send</span>
        <ScheduleSend
          value={when}
          onChange={(date, nextPreset) => {
            setWhen(date)
            setPreset(nextPreset)
          }}
        />
        <span className="font-dotmatrix text-xs text-muted-foreground">preset={preset}</span>
      </div>
      <p className="text-sm font-normal text-muted-foreground">
        {when
          ? `Queued for ${when.toLocaleString("en-US")}.`
          : "Will send as soon as you hit Send."}
      </p>
    </div>
  )
}

export default ScheduleSendExample
