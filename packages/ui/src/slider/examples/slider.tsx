import { useEffect, useState } from "react"

import { Slider } from "@kumi/ui/slider"
import { useDemoValues } from "@kumi/ui/playground"

type SliderValues = { value: number }

export default function SliderDemo() {
  const v = useDemoValues<SliderValues>("slider")
  const [level, setLevel] = useState(v.value)

  useEffect(() => {
    setLevel(v.value)
  }, [v.value])

  return (
    <div className="grid w-80 max-w-sm gap-5">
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
