import { QualityGate } from "@/components/ui/quality-gate"

export default function QualityGateDemo() {
  return (
    <QualityGate
      checks={[
        { label: "Type checking", status: "pass", detail: "0 ERRORS" },
        { label: "Lint", status: "pass" },
        { label: "Tests", status: "pending", detail: "42/48" },
      ]}
    />
  )
}
