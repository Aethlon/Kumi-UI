import * as React from "react"

import { SettingsPanel } from "@kumi/ui/settings-panel"

export default function SettingsPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <SettingsPanel
        onItemChange={(id, checked) => setLast(id + "=" + (checked ? "on" : "off"))}
        items={[
          { id: "alerts", label: "Email alerts", description: "Failures and recoveries", checked: true },
          { id: "telemetry", label: "Share telemetry", description: "Anonymous latency samples", checked: false },
          { id: "compact", label: "Compact density", description: "Locked by workspace policy", checked: true, disabled: true },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}
