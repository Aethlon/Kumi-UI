import * as React from "react"

import { Button } from "@kumi/ui/button"
import { MultiSelectField } from "@kumi/ui/multi-select-field"

export default function MultiSelectFieldExample() {
  const [value, setValue] = React.useState<string[]>(["design", "ai"])
  const [second, setSecond] = React.useState<string[]>([])

  return (
    <div className="grid w-full max-w-sm gap-5">
      <MultiSelectField label="Project tags" value={value} onValueChange={setValue} />
      <MultiSelectField label="Up to three owners" placeholder="Pick owners" maxSelected={3} value={second} onValueChange={setSecond} />
      <div className="flex flex-wrap gap-1.5">
        <Button type="button" variant="secondary" size="sm" onClick={() => setValue(["engineering", "api"])}>
          Engineering preset
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setValue([])}>
          Clear
        </Button>
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        TAGS / {value.length} · OWNERS / {second.length}/3
      </p>
    </div>
  )
}
