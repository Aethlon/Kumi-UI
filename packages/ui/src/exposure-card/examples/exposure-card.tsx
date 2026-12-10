import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { ExposureCard } from "@kumi/ui/exposure-card"

import { Button } from "../../button/button"

export function ExposureCardExample() {
  const [exposed, setExposed] = useState(32)
  return (
    <div className="grid w-full max-w-md gap-3">
      <ExposureCard
        label="Internet exposure"
        exposedAssets={exposed}
        totalAssets={480}
        surface="Public"
        breakdown={[
          { label: "Open storage buckets", count: 6 },
          { label: "Legacy admin panels", count: 4 },
        ]}
      />
      <div className="flex items-center gap-2">
        <Button type="button" size="icon-sm" variant="outline" aria-label="Fewer exposed assets" onClick={() => setExposed((v) => Math.max(0, v - 4))}>
          <Minus size={14} weight="light" aria-hidden />
        </Button>
        <Button type="button" size="icon-sm" variant="outline" aria-label="More exposed assets" onClick={() => setExposed((v) => Math.min(480, v + 4))}>
          <Plus size={14} weight="light" aria-hidden />
        </Button>
      </div>
    </div>
  )
}

export default ExposureCardExample
