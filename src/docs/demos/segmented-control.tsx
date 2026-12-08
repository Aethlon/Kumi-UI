import { SegmentedControl } from "@/components/ui/segmented-control"

export default function SegmentedControlDemo() {
  return (
    <SegmentedControl
      defaultValue="day"
      options={[
        { value: "hour", label: "Hour" },
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  )
}
