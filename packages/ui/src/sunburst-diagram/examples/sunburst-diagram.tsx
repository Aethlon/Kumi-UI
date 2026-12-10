import { SunburstDiagram, type SunburstNode } from "@kumi/ui/sunburst-diagram"

const root: SunburstNode = {
  id: "revenue",
  label: "Revenue",
  value: 0,
  children: [
    {
      id: "product",
      label: "Product",
      value: 0,
      tone: "sky",
      children: [
        { id: "platform", label: "Platform", value: 420, tone: "sky" },
        { id: "api", label: "API plans", value: 260, tone: "cyan" },
        { id: "marketplace", label: "Marketplace", value: 140, tone: "emerald" },
      ],
    },
    {
      id: "services",
      label: "Services",
      value: 0,
      tone: "amber",
      children: [
        { id: "support", label: "Support", value: 180, tone: "amber" },
        { id: "onboarding", label: "Onboarding", value: 90, tone: "orange" },
      ],
    },
    { id: "licensing", label: "Licensing", value: 210, tone: "violet" },
  ],
}

export default function SunburstDiagramDemo() {
  return (
    <div className="w-full max-w-xl">
      <SunburstDiagram root={root} defaultActiveId="product" />
    </div>
  )
}
