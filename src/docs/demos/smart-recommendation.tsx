import { SmartRecommendation } from "@/components/ui/smart-recommendation"

export default function SmartRecommendationDemo() {
  return (
    <SmartRecommendation
      recommendations={[
        {
          id: "rollback",
          label: "Roll back",
          title: "Roll back RELAY-0420 to the last stable config",
          body: "The retry storm started with the 14:02 config push. Rolling back restores the previous backoff in minutes and keeps checkout stable while the patch is reviewed.",
          confidence: 0.87,
        },
        {
          id: "patch",
          label: "Patch retry",
          title: "Ship the retry backoff patch to checkout",
          body: "Cap jittered retries at three attempts and spread them over the existing backoff window. Fixes the storm without a rollback, but needs a staged rollout first.",
          confidence: 0.74,
        },
        {
          id: "escalate",
          label: "Escalate",
          title: "Escalate RELAY-0420 to the on-call engineer",
          body: "Hand the trace bundle and the drafted patch to on-call. Safest for blameless review, but checkout stays degraded until someone picks it up.",
          confidence: 0.52,
        },
      ]}
    />
  )
}
