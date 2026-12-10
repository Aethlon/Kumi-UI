import { useState } from "react"

import { BigNumber } from "@kumi/ui/big-number"

const READINGS = [
  { value: 128492, delta: 12.4, caption: "vs. previous 30 days" },
  { value: 104208, delta: -3.1, caption: "vs. previous 30 days" },
]

export default function BigNumberDemo() {
  const [index, setIndex] = useState(0)
  const reading = READINGS[index]

  return (
    <div className="grid w-full max-w-md gap-3">
      <BigNumber
        label="Active sessions"
        value={reading.value}
        unit="users"
        delta={reading.delta}
        caption={reading.caption}
      />
      <button
        type="button"
        onClick={() => setIndex((current) => (current + 1) % READINGS.length)}
        className="w-fit rounded-md border border-border/35 bg-card px-2.5 py-1.5 text-sm text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        Switch reading
      </button>
    </div>
  )
}
