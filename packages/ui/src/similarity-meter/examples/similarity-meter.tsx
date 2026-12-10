import { useState } from "react"

import { SimilarityMeter } from "@kumi/ui/similarity-meter"

export default function SimilarityMeterDemo() {
  const [percent, setPercent] = useState(82)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <SimilarityMeter
        leftLabel="Refund policy v3"
        leftMeta="doc_4821"
        rightLabel="Refund policy v4 draft"
        rightMeta="doc_5190"
        score={percent / 100}
      />
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="similarity-demo-range"
          className="text-sm font-normal text-muted-foreground"
        >
          Similarity
        </label>
        <input
          id="similarity-demo-range"
          type="range"
          min={0}
          max={100}
          value={percent}
          aria-label="Similarity percent"
          onChange={(event) => setPercent(Number(event.target.value))}
          className="w-full accent-[var(--brand)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        />
      </div>
    </div>
  )
}
