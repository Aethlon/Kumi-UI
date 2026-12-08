import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldDemo() {
  return (
    <div className="grid max-w-sm gap-4">
      <Field label="Relay name" required hint="Shown in telemetry.">
        <Input placeholder="RELAY-0420" />
      </Field>
      <Field label="Callsign" error="Callsign is already registered.">
        <Input defaultValue="AETHLON-02" aria-invalid />
      </Field>
    </div>
  )
}
