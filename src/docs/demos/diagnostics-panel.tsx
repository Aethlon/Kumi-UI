import { DiagnosticsPanel } from "@/components/ui/diagnostics-panel"

export default function DiagnosticsPanelDemo() {
  return (
    <DiagnosticsPanel
      diagnostics={[
        { severity: "error", message: "Property 'accent' does not exist on type 'Theme'", file: "settings.tsx", line: 42 },
        { severity: "warning", message: "Unused import 'useMemo'", file: "App.tsx", line: 7 },
        { severity: "info", message: "Deprecated prop 'variant' — use 'tone'", file: "panel.tsx", line: 18 },
      ]}
    />
  )
}
