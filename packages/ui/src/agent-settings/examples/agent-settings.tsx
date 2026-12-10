import * as React from "react"

import { AgentSettings, type AgentSettingsValues } from "@kumi/ui/agent-settings"

export default function AgentSettingsDemo() {
  const [values, setValues] = React.useState<AgentSettingsValues>({
    model: "auto",
    temperature: 0.4,
    maxSteps: 12,
    autoApproveTools: false,
    streaming: true,
  })
  const [saved, setSaved] = React.useState("none")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AgentSettings
        value={values}
        onChange={setValues}
        onSave={(next) => setSaved(`${next.model}-${next.maxSteps}`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {values.model.toUpperCase()} · T {values.temperature.toFixed(1)} · {values.maxSteps} STEPS ·{" "}
        {values.autoApproveTools ? "AUTO-APPROVE ON" : "AUTO-APPROVE OFF"} · SAVED / {saved.toUpperCase()}
      </p>
    </div>
  )
}
