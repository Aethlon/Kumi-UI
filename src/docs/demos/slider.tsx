import { useState } from "react"

import { Slider } from "@/components/ui/slider"

export default function SliderDemo() {
  const [level, setLevel] = useState(62)

  return (
    <div className="grid max-w-sm gap-5">
      <div className="flex items-baseline justify-between">
        <span className="font-normal text-sm text-foreground">Throttle</span>
        <span className="font-dotmatrix text-sm text-muted-foreground">
          {level}%
        </span>
      </div>
      <Slider
        value={[level]}
        onValueChange={(value) =>
          setLevel(Array.isArray(value) ? (value[0] ?? 0) : value)
        }
        min={0}
        max={100}
        step={5}
      />
    </div>
  )
}
