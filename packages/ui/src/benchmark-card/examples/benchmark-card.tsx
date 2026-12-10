import * as React from "react"

import { Button } from "@kumi/ui/button"
import { BenchmarkCard } from "@kumi/ui/benchmark-card"

export default function BenchmarkCardExample() {
  const [value, setValue] = React.useState(12.4)

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-3">
      <BenchmarkCard
        label="Render time"
        value={value}
        baseline={18}
        unit="ms"
        description="Median of 20 runs on the same machine."
      />
      <div className="flex gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => setValue((prev) => Math.max(1, Math.round((prev - 1.2) * 10) / 10))}
        >
          Faster run
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => setValue((prev) => Math.round((prev + 1.2) * 10) / 10)}
        >
          Slower run
        </Button>
      </div>
    </div>
  )
}
