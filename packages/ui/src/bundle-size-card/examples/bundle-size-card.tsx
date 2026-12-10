import { useState } from "react"

import { BundleSizeCard } from "@kumi/ui/bundle-size-card"

const FILES = [
  { name: "main.js", sizeKb: 312, gzipKb: 96 },
  { name: "vendor.js", sizeKb: 428, gzipKb: 138 },
  { name: "charts.js", sizeKb: 164, gzipKb: 52 },
]

export function BundleSizeCardExample() {
  const [preferGzip, setPreferGzip] = useState(true)
  return (
    <div className="grid w-full max-w-md gap-4">
      <BundleSizeCard totalKb={904} gzipKb={286} files={FILES} preferGzip={preferGzip} />
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Size mode">
        <button
          type="button"
          aria-pressed={preferGzip}
          onClick={() => setPreferGzip(true)}
          className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
        >
          Gzipped sizes
        </button>
        <button
          type="button"
          aria-pressed={!preferGzip}
          onClick={() => setPreferGzip(false)}
          className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
        >
          Raw sizes
        </button>
      </div>
      <BundleSizeCard title="No breakdown" totalKb={184} gzipKb={61} />
    </div>
  )
}

export default BundleSizeCardExample
