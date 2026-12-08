import * as React from "react"

import { FilterMenu } from "@/components/ui/filter-menu"

export default function FilterMenuDemo() {
  const [value, setValue] = React.useState<string[]>(["failed", "auth"])

  return (
    <FilterMenu
      groups={[
        {
          id: "status",
          label: "Status",
          options: [
            { value: "failed", label: "Failed", count: 12 },
            { value: "running", label: "Running", count: 4 },
            { value: "completed", label: "Completed", count: 128 },
          ],
        },
        {
          id: "source",
          label: "Source",
          options: [
            { value: "auth", label: "Auth service", count: 9 },
            { value: "billing", label: "Billing", count: 3 },
            { value: "telemetry", label: "Telemetry", count: 21 },
          ],
        },
        {
          id: "window",
          label: "Window",
          options: [
            { value: "1h", label: "Last hour" },
            { value: "24h", label: "Last 24 hours" },
            { value: "7d", label: "Last 7 days" },
          ],
        },
      ]}
      value={value}
      onChange={setValue}
    />
  )
}
