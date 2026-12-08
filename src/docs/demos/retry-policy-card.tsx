import { RetryPolicyCard } from "@/components/ui/retry-policy-card"

export default function RetryPolicyCardDemo() {
  return (
    <RetryPolicyCard
      defaultPolicy={{
        maxRetries: 4,
        strategy: "exponential",
        baseDelayMs: 750,
        jitter: true,
      }}
      onSave={() => undefined}
    />
  )
}
