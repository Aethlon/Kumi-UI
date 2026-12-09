import * as React from "react"

import { AspectPicker } from "@kumi/ui/aspect-picker"

function AspectPickerExample() {
  const [aspect, setAspect] = React.useState("16:9")
  const [ratio, setRatio] = React.useState<[number, number]>([16, 9])

  function handle(id: string) {
    setAspect(id)
    const [w, h] = id.split(":").map(Number)
    setRatio([w ?? 1, h ?? 1])
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <AspectPicker value={aspect} onValueChange={handle} />
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="rounded-lg border border-brand/60 bg-brand/10 transition-[width,height] duration-300 ease-[var(--ease-smooth)]"
          style={{ aspectRatio: `${ratio[0]} / ${ratio[1]}`, width: ratio[0] >= ratio[1] ? "10rem" : "5.625rem" }}
        />
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          FRAME {aspect} · LIVE PREVIEW
        </p>
      </div>
    </div>
  )
}

export { AspectPickerExample }
export default AspectPickerExample
