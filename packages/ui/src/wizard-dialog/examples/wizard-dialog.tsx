import * as React from "react"

import { WizardDialog } from "@kumi/ui/wizard-dialog"

export default function WizardDialogExample() {
  const [done, setDone] = React.useState(false)

  return (
    <div className="grid justify-items-start gap-3">
      <WizardDialog
        title="Provision relay"
        description="Three quick steps to bring a relay online."
        meta="REL-0420 / setup"
        triggerLabel="Provision relay"
        steps={[
          {
            id: "endpoint",
            label: "Endpoint",
            description: "Where the relay reports telemetry.",
            content: (
              <p className="text-muted-foreground">
                Ingest endpoint <span className="font-dotmatrix text-[0.7rem]">INGEST-01</span> is
                used for all regions.
              </p>
            ),
          },
          {
            id: "retention",
            label: "Retention",
            description: "How long samples are kept.",
            content: (
              <p className="text-muted-foreground">
                Default retention is 30 days; it can be lowered later per
                relay.
              </p>
            ),
          },
          {
            id: "review",
            label: "Review",
            description: "Confirm before the relay goes live.",
            content: (
              <p className="text-muted-foreground">
                Finishing provisions the relay and starts telemetry
                immediately.
              </p>
            ),
          },
        ]}
        onComplete={() => setDone(true)}
        onCancel={() => setDone(false)}
      />
      {done ? (
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          Relay provisioned
        </p>
      ) : null}
    </div>
  )
}
