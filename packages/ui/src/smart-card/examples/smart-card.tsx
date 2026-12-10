import { SmartCard } from "@kumi/ui/smart-card"

export default function SmartCardDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <SmartCard
        title="Ship the retry backoff patch"
        insight="Cap jittered retries at three attempts and spread them over the existing backoff window. This removes the retry storm without a rollback."
        confidence={0.87}
        meta="Insight / RELAY-0420 · 2m ago"
      />
      <SmartCard
        title="Defer the config push"
        insight="Checkout traffic is still climbing. Waiting for the hourly peak to pass keeps the blast radius small if the new TTL misbehaves."
        confidence={0.54}
        meta="Insight / RELAY-0421 · 9m ago"
        variant="quiet"
      />
    </div>
  )
}
