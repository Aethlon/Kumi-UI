import { AgentFinder } from "@/components/ui/agent-finder"

export default function AgentFinderDemo() {
  return (
    <AgentFinder
      title="Run #4821"
      agents={[
        {
          id: "atlas",
          name: "Atlas",
          calls: [
            {
              id: "read-relay",
              name: "read_file",
              type: "read",
              size: "4.2 KB",
              duration: "0.8s",
              args: '{ path: "src/relay.ts", range: [1, 128] }',
              result: "128 lines returned · heartbeat loop at L84",
            },
            {
              id: "search-code",
              name: "search_code",
              type: "search",
              size: "1.1 KB",
              duration: "1.4s",
              args: '{ query: "heartbeat", scoped: "src/**" }',
              result: "3 matches in relay.ts, heartbeat.test.ts",
            },
            {
              id: "edit-file",
              name: "edit_file",
              type: "edit",
              size: "2.7 KB",
              duration: "2.1s",
              args: '{ path: "src/relay.ts", patch: "backoff 250ms → 500ms" }',
              result: "Applied cleanly · 1 hunk, +3 −1 lines",
            },
          ],
        },
        {
          id: "scout",
          name: "Scout",
          calls: [
            {
              id: "index-corpus",
              name: "index_corpus",
              type: "index",
              size: "18.4 MB",
              duration: "44s",
              args: '{ corpus: "workspace", chunk: 512 }',
              result: "1,284 chunks indexed · 62% coverage",
            },
            {
              id: "fetch-telemetry",
              name: "fetch_telemetry",
              type: "read",
              size: "0.9 KB",
              duration: "0.6s",
              args: '{ host: "RELAY-0420", window: "24h" }',
              result: "p95 latency 212ms · 0 dropped beats",
            },
          ],
        },
        {
          id: "relay",
          name: "Relay",
          calls: [
            {
              id: "run-tests",
              name: "run_tests",
              type: "test",
              size: "6.3 KB",
              duration: "18s",
              args: '{ suite: "checkout", filter: "heartbeat" }',
              result: "PASS 12/12 · 1.8s suite time",
            },
            {
              id: "git-diff",
              name: "git_diff",
              type: "read",
              size: "3.0 KB",
              duration: "0.4s",
              args: '{ against: "main", staged: false }',
              result: "2 files changed · +41 −9 lines",
            },
          ],
        },
      ]}
    />
  )
}
