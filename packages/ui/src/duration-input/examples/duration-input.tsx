import * as React from "react"

import { DurationInput } from "@kumi/ui/duration-input"
import { Badge } from "@kumi/ui/badge"

export default function DurationInputDemo() {
  const [seconds, setSeconds] = React.useState(5400)
  return (
    <div className="grid w-full max-w-md gap-3">
      <DurationInput label="Session length" value={seconds} onValueChange={setSeconds} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Total{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {seconds}s
        </Badge>
      </p>
      <DurationInput label="No seconds" defaultValue={3720} showSeconds={false} />
      <DurationInput label="Disabled" defaultValue={600} disabled />
    </div>
  )
}
