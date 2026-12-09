import { ToolCallsNetwork } from "@kumi/ui/tool-calls-network"

export default function ToolCallsNetworkDemo() {
  return (
    <ToolCallsNetwork
      title="Calls waterfall"
      subtitle="Run #A013F network trace"
      calls={[
        { id: "n1", name: "plan.model", kind: "llm", startMs: 0, durationMs: 420, status: "200", tokens: 1240, request: '{ "model": "kumi-4.5", "messages": 6 }', response: '{ "steps": 4 }' },
        { id: "n2", name: "repo.search", kind: "tool", startMs: 430, durationMs: 190, status: "200", request: '{ "query": "retry cap" }', response: '{ "hits": 4 }' },
        { id: "n3", name: "shell.run vitest", kind: "tool", startMs: 630, durationMs: 540, status: "exit 1", retries: 1, request: '{ "cmd": "npm test -- retry" }', response: '{ "exitCode": 1, "failed": "currency rounding" }' },
        { id: "n4", name: "browser.open staging", kind: "tool", startMs: 1180, durationMs: 280, status: "401", retries: 0, request: '{ "url": "staging.aethlon.xyz/billing" }', response: '{ "error": "session expired" }' },
        { id: "n5", name: "synth.model", kind: "llm", startMs: 1470, durationMs: 490, status: "200", tokens: 1860, request: '{ "tokens": 1860 }', response: '{ "patchReady": true }' },
      ]}
    />
  )
}
