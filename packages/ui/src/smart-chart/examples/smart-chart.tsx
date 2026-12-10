import { SmartChart } from "@kumi/ui/smart-chart"

export default function SmartChartDemo() {
  return (
    <div className="w-full max-w-lg">
      <SmartChart
        title="Workspace visits"
        description="Last seven days"
        unit=" visits"
        insight="Friday is the peak day, but Monday grew 18% week over week — the new onboarding flow is pulling morning traffic forward."
        confidence={0.79}
        data={[
          { label: "Mon", value: 1240 },
          { label: "Tue", value: 1085 },
          { label: "Wed", value: 1420 },
          { label: "Thu", value: 1310 },
          { label: "Fri", value: 1680 },
          { label: "Sat", value: 640 },
          { label: "Sun", value: 720 },
        ]}
      />
    </div>
  )
}
