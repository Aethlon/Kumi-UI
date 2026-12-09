import { ChangeSummary } from "@kumi/ui/change-summary"

export default function ChangeSummaryDemo() {
  return (
    <ChangeSummary
      rows={[
        { label: "Median latency", value: "214ms", delta: "-18%", direction: "down" },
        { label: "Pass rate", value: "98.4%", delta: "+2.1%", direction: "up" },
        { label: "Token budget", value: "42.1K", delta: "+6%", direction: "up" },
        { label: "Blocked rules", value: "0", delta: "0", direction: "flat" },
      ]}
    />
  )
}
