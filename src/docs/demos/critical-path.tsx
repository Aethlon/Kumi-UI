import { CriticalPath } from "@/components/ui/critical-path"

export default function CriticalPathDemo() {
  return (
    <CriticalPath
      title="Run #A013F — critical path"
      duration="1m 24s"
      ruler={["0s", "21s", "42s", "1m 03s", "1m 24s"]}
      lanes={[
        {
          agent: "Planner",
          spans: [
            { label: "Plan run", start: 0, duration: 0.14, critical: true },
            { label: "Re-plan on block", start: 0.58, duration: 0.08 },
          ],
        },
        {
          agent: "Researcher",
          spans: [
            { label: "Retrieve contracts", start: 0.14, duration: 0.24, critical: true },
            { label: "Summarise", start: 0.2, duration: 0.16 },
          ],
        },
        {
          agent: "Coder",
          spans: [
            { label: "Heartbeat patch", start: 0.38, duration: 0.28, critical: true },
            { label: "Lint pass", start: 0.42, duration: 0.12 },
          ],
        },
        {
          agent: "Reviewer",
          spans: [
            { label: "Run test suite", start: 0.66, duration: 0.2, critical: true },
            { label: "Queue diff review", start: 0.86, duration: 0.14, critical: true },
          ],
        },
      ]}
    />
  )
}
