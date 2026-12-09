import { ParallelAttempts } from "@kumi/ui/parallel-attempts"

export default function ParallelAttemptsDemo() {
  return (
    <ParallelAttempts
      attempts={[
        { id: "a1", model: "claude-4.5-sonnet", progress: 100, score: 0.94, latency: "1.8s", winner: true, summary: "Minimal patch + all edge-case specs included." },
        { id: "a2", model: "gpt-5-codex", progress: 100, score: 0.89, latency: "1.4s", summary: "Clean refactor but omitted empty-array guard." },
        { id: "a3", model: "gemini-2.5-pro", progress: 84, latency: "2.1s", summary: "Generating verification harness…" },
      ]}
    />
  )
}
