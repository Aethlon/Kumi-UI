import { ThinkingState } from "@kumi/ui/thinking-state"

export default function ThinkingStateDemo() {
  return (
    <ThinkingState
      title="Reasoning across repository"
      elapsedSeconds={6}
      sources={["retry.ts", "otel-spans", "README.md"]}
      steps={[
        "Verified backoff jitter variance matches AWS specification.",
        "Traced duplicate Retry-After headers in eu-west ingress.",
        "Preparing minimal diff without changing public exports.",
      ]}
    />
  )
}
