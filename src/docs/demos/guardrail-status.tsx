import { GuardrailStatus } from "@/components/ui/guardrail-status"

export default function GuardrailStatusDemo() {
  return (
    <GuardrailStatus
      checks={[
        { label: "Prompt injection", status: "pass", detail: "0.02" },
        { label: "PII in output", status: "warn", detail: "1 FLAG" },
        { label: "Disallowed content", status: "pass" },
      ]}
    />
  )
}
