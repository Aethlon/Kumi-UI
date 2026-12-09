import { ConflictRadar } from "@kumi/ui/conflict-radar"

export default function ConflictRadarDemo() {
  return (
    <ConflictRadar
      conflicts={[
        {
          file: "checkout/retry.ts",
          choices: [
            { agent: "Patcher", summary: "Cap exponential backoff at 5000 ms with full jitter." },
            { agent: "Perf", summary: "Use fixed 800 ms window + token-bucket limiter." },
          ],
        },
        {
          file: "tests/retry.test.ts",
          choices: [
            { agent: "Patcher", summary: "Assert jitter bounds across 10 simulated 503 drops." },
            { agent: "Perf", summary: "Benchmark throughput under 50 concurrent streams." },
          ],
        },
      ]}
    />
  )
}
