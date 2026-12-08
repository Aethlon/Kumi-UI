import { TraceWaterfall } from "@/components/ui/trace-waterfall"

export default function TraceWaterfallDemo() {
  return (
    <TraceWaterfall
      spans={[
        { label: "Retrieve context", start: 0, duration: 28, cost: "0.4S" },
        { label: "Planner", start: 18, duration: 34, depth: 1, cost: "0.9S" },
        { label: "Tool: relay_status", start: 32, duration: 22, depth: 2, cost: "$0.01" },
        { label: "Synthesize answer", start: 58, duration: 30, cost: "1.2S" },
      ]}
    />
  )
}
