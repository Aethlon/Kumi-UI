import { RateLimitPlanner } from "@/components/ui/rate-limit-planner"

export default function RateLimitPlannerDemo() {
  return (
    <RateLimitPlanner
      adjustable
      hours={[
        { label: "00", planned: 4200, limit: 20000 },
        { label: "03", planned: 3100, limit: 20000 },
        { label: "06", planned: 6800, limit: 20000 },
        { label: "09", planned: 17400, limit: 20000 },
        { label: "12", planned: 22800, limit: 20000 },
        { label: "15", planned: 19600, limit: 20000 },
        { label: "18", planned: 15200, limit: 20000 },
        { label: "21", planned: 9100, limit: 20000 },
      ]}
    />
  )
}
