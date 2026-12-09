import { ToolCallsNetwork } from "@kumi/ui/tool-calls-network"

export default function ToolCallsNetworkDemo() {
  return (
    <ToolCallsNetwork
      calls={[
        { id: "n1", name: "plan.model", kind: "llm", startMs: 0, durationMs: 420, status: "200", request: '{ "model": "kumi-4.5", "messages": 6 }', response: '{ "steps": 3 }' },
        { id: "n2", name: "repo.search", kind: "tool", startMs: 430, durationMs: 190, status: "200", request: '{ "query": "retry cap" }', response: '{ "hits": 4 }' },
        { id: "n3", name: "sql.trace", kind: "tool", startMs: 620, durationMs: 310, status: "retry", retries: 1, request: '{ "traceId": "A013F" }', response: '{ "spans": 312 }' },
        { id: "n4", name: "synth.model", kind: "llm", startMs: 940, durationMs: 580, status: "200", request: '{ "tokens": 2480 }', response: '{ "patchReady": true }' },
      ]}
    />
  )
}
