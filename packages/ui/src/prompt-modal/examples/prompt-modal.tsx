import * as React from "react"

import { PromptModal } from "@kumi/ui/prompt-modal"

export default function PromptModalExample() {
  const [name, setName] = React.useState("relay-alpha")

  return (
    <div className="grid justify-items-start gap-3">
      <PromptModal
        title="Rename relay"
        description="The new name appears in telemetry and alerts."
        meta="REL-0420"
        label="Relay name"
        placeholder="relay-alpha"
        defaultValue={name}
        submitLabel="Save name"
        onSubmit={(value) => setName(value)}
      />
      <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
        Current / {name}
      </p>
    </div>
  )
}
