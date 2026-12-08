import { GuardrailFunnel } from "@/components/ui/guardrail-funnel"

export default function GuardrailFunnelDemo() {
  return (
    <GuardrailFunnel
      stages={[
        { label: "Incoming prompts", incoming: 12480, blocked: 312 },
        { label: "Policy checks", incoming: 12168, blocked: 148 },
        { label: "PII scan", incoming: 12020, blocked: 86 },
        { label: "Output filter", incoming: 11934, blocked: 204 },
        { label: "Delivered", incoming: 11730, blocked: 0 },
      ]}
    />
  )
}
