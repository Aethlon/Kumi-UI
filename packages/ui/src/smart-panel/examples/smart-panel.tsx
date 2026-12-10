import { SmartPanel } from "@kumi/ui/smart-panel"

export default function SmartPanelDemo() {
  return (
    <div className="w-full max-w-lg">
      <SmartPanel
        title="Checkout retries are still elevated"
        meta="RUN / 0420"
        confidence={0.82}
        insight="Retry volume doubled after the 14:02 config push. The new TTL removed jitter, so clients now retry in lockstep and amplify every slow dependency."
        points={[
          "Restore jitter on the checkout retry policy",
          "Cap attempts at three with exponential backoff",
          "Watch p95 latency for one peak cycle before closing",
        ]}
      />
    </div>
  )
}
