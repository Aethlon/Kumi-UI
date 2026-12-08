import { GenerativeForm } from "@/components/ui/generative-form"

export default function GenerativeFormDemo() {
  return (
    <GenerativeForm
      submitLabel="Save channels"
      fields={[
        { name: "name", label: "Channel name", type: "text", placeholder: "RELAY-0420" },
        { name: "mode", label: "Mode", type: "select", options: ["Primary", "Mirror", "Archive"] },
        { name: "telemetry", label: "Telemetry", type: "switch", defaultValue: true },
      ]}
    />
  )
}
