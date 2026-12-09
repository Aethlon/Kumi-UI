import { GanttChart } from "@kumi/ui/gantt-chart"

/* A four-phase product plan with real dates. Today (Dec 2026) falls inside
   the range, so the chart renders its today line. */
export default function GanttChartDemo() {
  return (
    <GanttChart
      tasks={[
        {
          label: "Discovery",
          start: "2026-11-16",
          end: "2026-12-04",
          progress: 100,
          status: "complete",
          assignee: "Mira Chen",
        },
        {
          label: "Design system",
          start: "2026-12-07",
          end: "2026-12-24",
          progress: 62,
          status: "on-track",
          dependencies: ["Discovery"],
          assignee: "Ari Okafor",
        },
        {
          label: "Build core",
          start: "2027-01-04",
          end: "2027-02-12",
          progress: 34,
          status: "at-risk",
          dependencies: ["Design system"],
          assignee: "Atlas squad",
        },
        {
          label: "Beta rollout",
          start: "2027-02-15",
          end: "2027-03-12",
          progress: 0,
          status: "pending",
          assignee: "Nadia Park",
        },
        {
          label: "Launch",
          start: "2027-03-19",
          milestone: true,
          status: "pending",
        },
      ]}
    />
  )
}
