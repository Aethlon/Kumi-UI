import { ErrorStackTrace } from "@/components/ui/error-stack-trace"

export default function ErrorStackTraceDemo() {
  return (
    <ErrorStackTrace
      error="TypeError: Cannot read properties of undefined (reading 'agent')"
      frames={[
        { fn: "renderRun", file: "run-view.tsx", line: 42 },
        { fn: "RelayCard", file: "relay-card.tsx", line: 18 },
        { fn: "App", file: "main.tsx", line: 9 },
      ]}
    />
  )
}
