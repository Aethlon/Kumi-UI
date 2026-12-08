import { MultiSelect } from "@/components/ui/multi-select"

export default function MultiSelectDemo() {
  return (
    <MultiSelect
      defaultValue={["telemetry"]}
      options={[
        { value: "telemetry", label: "Telemetry" },
        { value: "logs", label: "Logs" },
        { value: "metrics", label: "Metrics" },
        { value: "alerts", label: "Alerts" },
      ]}
    />
  )
}
