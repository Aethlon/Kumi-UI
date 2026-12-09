import { CompactBreakdown } from "@kumi/ui/compact-breakdown"

export default function CompactBreakdownDemo() {
  return (
    <CompactBreakdown
      periods={[
        {
          id: "7d",
          label: "7D",
          total: "$142.80",
          items: [
            { name: "Orchestration", value: 68, formatted: "$68.00" },
            { name: "Verification", value: 49, formatted: "$49.00" },
            { name: "Search tools", value: 25.8, formatted: "$25.80" },
          ],
        },
        {
          id: "30d",
          label: "30D",
          total: "$590.40",
          items: [
            { name: "Verification", value: 280, formatted: "$280.00" },
            { name: "Orchestration", value: 210, formatted: "$210.00" },
            { name: "Search tools", value: 100.4, formatted: "$100.40" },
          ],
        },
      ]}
    />
  )
}
