import { useEffect, useState } from "react"

import { Toggle } from "@kumi/ui/toggle"
import { useDemoValues } from "@kumi/ui/playground"

type ToggleValues = {
  variant: "default" | "outline"
  size: "default" | "sm" | "lg"
  pressed: boolean
  disabled: boolean
}

export default function ToggleDemo() {
  const v = useDemoValues<ToggleValues>("toggle")
  const [pressed, setPressed] = useState(v.pressed)

  useEffect(() => {
    setPressed(v.pressed)
  }, [v.pressed])

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle
        variant={v.variant}
        size={v.size}
        pressed={pressed}
        onPressedChange={(next) => setPressed(next)}
        disabled={v.disabled}
      >
        Pin
      </Toggle>
      <span className="font-dotmatrix text-xs text-muted-foreground">
        {pressed ? "PRESSED" : "UNPRESSED"}
      </span>
    </div>
  )
}
