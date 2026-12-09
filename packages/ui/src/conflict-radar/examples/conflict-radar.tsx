import { ConflictRadar } from "@kumi/ui/conflict-radar"

export default function ConflictRadarDemo() {
  return (
    <ConflictRadar
      title="Concurrent worktree collisions"
      subtitle="Waiting on 2 branch picks before merge"
      conflicts={[
        {
          file: "checkout/retry.ts",
          choices: [
            { agent: "Patcher", summary: "Cap exponential backoff at 5,000 ms with full jitter." },
            { agent: "Perf", summary: "Replace retry loop with bounded token-bucket limiter." },
          ],
        },
        {
          file: "tests/retry.test.ts",
          choices: [
            { agent: "Patcher", summary: "Assert jitter ceiling across 10 simulated 503 drops." },
            { agent: "Perf", summary: "Benchmark throughput under 50 concurrent streams." },
          ],
        },
      ]}
    />
  )
}
