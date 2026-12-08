import { AgentRunTimeline } from "@/components/ui/agent-run-timeline"

export default function AgentRunTimelineDemo() {
  return (
    <AgentRunTimeline
      runId="RUN-8F31K2"
      progress={{ done: 3, total: 5 }}
      onRetry={() => undefined}
      onCancel={() => undefined}
      events={[
        {
          time: "00:00:04",
          title: "Plan approved",
          description: "Operator approved the 5-step consolidation plan.",
        },
        {
          time: "00:00:31",
          title: "Searched the repository",
          description: "Found 14 billing routes across 6 files.",
          tool: { name: "search_files", status: "complete", duration: "0.8s" },
        },
        {
          time: "00:01:12",
          title: "Read the settings panels",
          tool: { name: "read_file", status: "complete", duration: "1.4s" },
        },
        {
          time: "00:02:03",
          title: "Running the test suite",
          description: "Checkout and billing specs in progress.",
          tool: { name: "run_tests", status: "running", duration: "12s" },
        },
      ]}
    />
  )
}
