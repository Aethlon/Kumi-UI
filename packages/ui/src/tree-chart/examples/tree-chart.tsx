import { TreeChart, type TreeChartNode } from "@kumi/ui/tree-chart"

const data: TreeChartNode[] = [
  {
    id: "total",
    label: "Total traffic",
    sublabel: "last 30 days",
    value: 48210,
    children: [
      {
        id: "organic",
        label: "Organic search",
        value: 21480,
        children: [
          { id: "google", label: "Google", value: 18220 },
          { id: "bing", label: "Bing", value: 2360 },
          { id: "duck", label: "DuckDuckGo", value: 900 },
        ],
      },
      {
        id: "referral",
        label: "Referral",
        value: 9610,
        children: [
          { id: "github", label: "GitHub", value: 5210 },
          { id: "news", label: "News sites", value: 4400 },
        ],
      },
      { id: "direct", label: "Direct", value: 17120 },
    ],
  },
]

export default function TreeChartDemo() {
  return (
    <div className="w-full max-w-md">
      <TreeChart data={data} defaultSelectedId="google" />
    </div>
  )
}
