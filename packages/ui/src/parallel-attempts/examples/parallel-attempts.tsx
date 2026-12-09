import { ParallelAttempts } from "@kumi/ui/parallel-attempts"

export default function ParallelAttemptsDemo() {
  return (
    <ParallelAttempts
      title="Best-of-3 generation"
      subtitle="Click any candidate or replay race"
      attempts={[
        { id: "a1", model: "claude-4.5-sonnet", progress: 100, score: 0.94, latency: "1.8s", cost: "$0.04", winner: true, summary: "Minimal patch + regression specs for edge 4xx drops." },
        { id: "a2", model: "gpt-5-codex", progress: 100, score: 0.89, latency: "1.4s", cost: "$0.05", summary: "Clean refactor; omitted empty-array guard." },
        { id: "a3", model: "gemini-2.5-pro", progress: 84, latency: "2.1s", cost: "$0.02", summary: "Running final property-based test shard…" },
      ]}
    />
  )
}
