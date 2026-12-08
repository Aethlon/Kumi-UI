import * as React from "react"

import { FormField } from "@/components/ui/form-field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function FormFieldDemo() {
  const [relayName, setRelayName] = React.useState("RELAY-0420")
  const [summary, setSummary] = React.useState("Weekly sync notes for the relay team.")
  const [callsign, setCallsign] = React.useState("AETHLON-02")

  return (
    <div className="grid w-full max-w-sm gap-4">
      <FormField
        label="Relay name"
        required
        maxLength={24}
        value={relayName}
        hint="Shown in telemetry and status pages."
      >
        <Input
          value={relayName}
          onChange={(event) => setRelayName(event.target.value)}
          placeholder="RELAY-0420"
        />
      </FormField>
      <FormField
        label="Summary"
        optional
        maxLength={140}
        value={summary}
        hint="One line for search results."
      >
        <Textarea
          value={summary}
          onChange={(event) => setSummary(event.target.value)}
          placeholder="What does this relay do?"
        />
      </FormField>
      <FormField
        label="Callsign"
        required
        value={callsign}
        error="Callsign is already registered."
      >
        <Input
          value={callsign}
          onChange={(event) => setCallsign(event.target.value)}
          aria-invalid
        />
      </FormField>
    </div>
  )
}
