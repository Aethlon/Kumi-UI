import { DeepResearchProgress } from "@kumi/ui/deep-research-progress"

export default function DeepResearchProgressDemo() {
  return (
    <DeepResearchProgress
      sources={[
        { id: "s1", title: "AWS backoff guidelines", host: "docs.aws" },
        { id: "s2", title: "Trace #A013F latency histogram", host: "otel.local" },
        { id: "s3", title: "PR #412 circuit breaker spec", host: "github" },
      ]}
      sections={[
        { id: "sec1", title: "1. Root cause timeline", status: "done", sourceIds: ["s2"] },
        { id: "sec2", title: "2. Jitter & cap tradeoff", status: "writing", sourceIds: ["s1", "s3"] },
        { id: "sec3", title: "3. Rollout verification plan", status: "pending", sourceIds: ["s2", "s3"] },
      ]}
    />
  )
}
