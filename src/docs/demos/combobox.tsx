import { useState } from "react"

import { Combobox, type ComboboxItemOption } from "@/components/ui/combobox"
import { Field } from "@/components/ui/field"

// Object items: `value` is the string id handed to onValueChange,
// `label` is what the list/input shows, `group` renders labelled blocks.
const RELAYS: ComboboxItemOption[] = [
  { value: "relay-0420", label: "RELAY-0420 · North gate", group: "North wing" },
  { value: "relay-013f", label: "RELAY-013F · North lab", group: "North wing" },
  { value: "relay-b77c", label: "RELAY-B77C · South gate", group: "South wing" },
  { value: "relay-9f2a", label: "RELAY-9F2A · South lab", group: "South wing" },
]

// Plain string items still work unchanged (value === label).
const ZONES = ["ZONE-A", "ZONE-B", "ZONE-C"]

export default function ComboboxDemo() {
  const [relay, setRelay] = useState<string | null>(null)

  return (
    <div className="grid max-w-xs gap-4">
      <Field label="Target relay">
        <Combobox
          items={RELAYS}
          value={relay}
          onValueChange={setRelay}
          placeholder="Search relays…"
        />
      </Field>
      <Field label="Zone">
        <Combobox items={ZONES} placeholder="Search zones…" />
      </Field>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {relay ? relay.toUpperCase() : "—"}
      </p>
    </div>
  )
}
