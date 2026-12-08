import { useState } from "react"

import { ModelPicker } from "@/components/ui/model-picker"

const MODELS = [
  {
    id: "meridian-pro",
    label: "Meridian Pro",
    provider: "Lumen",
    quality: 0.94,
    speed: 0.48,
    price: "$6 / 1M",
  },
  {
    id: "meridian-flash",
    label: "Meridian Flash",
    provider: "Lumen",
    quality: 0.78,
    speed: 0.92,
    price: "$0.80 / 1M",
  },
  {
    id: "atlas-deep",
    label: "Atlas Deep",
    provider: "Northwind",
    quality: 0.88,
    speed: 0.34,
    price: "$4 / 1M",
  },
  {
    id: "atlas-mini",
    label: "Atlas Mini",
    provider: "Northwind",
    quality: 0.66,
    speed: 0.98,
    price: "$0.25 / 1M",
  },
]

export default function ModelPickerDemo() {
  const [value, setValue] = useState("meridian-flash")

  return (
    <div className="flex flex-col items-start gap-3">
      <ModelPicker models={MODELS} value={value} onChange={setValue} />
      <p className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Selected {value}
      </p>
    </div>
  )
}
