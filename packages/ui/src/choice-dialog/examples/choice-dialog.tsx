import * as React from "react"

import { ChoiceDialog } from "@kumi/ui/choice-dialog"

const retentionOptions = [
  {
    value: "7d",
    label: "7 days",
    description: "Debug window only — lowest storage cost.",
  },
  {
    value: "30d",
    label: "30 days",
    description: "Balanced retention for incident review.",
  },
  {
    value: "90d",
    label: "90 days",
    description: "Quarterly audits and compliance exports.",
  },
]

export default function ChoiceDialogExample() {
  const [retention, setRetention] = React.useState<string | null>(null)

  return (
    <div className="grid justify-items-start gap-3">
      <ChoiceDialog
        title="Telemetry retention"
        description="How long should raw samples be kept?"
        meta="REL-0420 / storage"
        options={retentionOptions}
        defaultValue="30d"
        onConfirm={(value) => setRetention(value)}
      />
      {retention ? (
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          Retention / {retention}
        </p>
      ) : null}
    </div>
  )
}
