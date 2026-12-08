import { AgentSettingsPanel } from "@/components/ui/agent-settings-panel"

export default function AgentSettingsPanelDemo() {
  return (
    <AgentSettingsPanel
      defaultSettings={{
        name: "Support triage",
        temperature: 0.3,
        maxSteps: 16,
        tools: ["Web search", "Shell"],
      }}
      tools={[
        "Web search",
        "File reads",
        "Shell",
        "Browser",
        "Code edits",
        "Database",
      ]}
      onSave={() => undefined}
    />
  )
}
