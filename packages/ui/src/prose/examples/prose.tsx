import { useState } from "react"

import { Prose } from "@kumi/ui/prose"

type Size = "sm" | "default" | "lg"

const SIZES: Size[] = ["sm", "default", "lg"]

export default function ProseDemo() {
  const [size, setSize] = useState<Size>("default")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <Prose size={size}>
        <h2>Release notes</h2>
        <p>
          This build ships <strong>faster indexing</strong> and a calmer settings surface. Run{" "}
          <code>kumi sync</code> or read the <a href="#prose-demo">migration guide</a> before
          upgrading.
        </p>
        <ul>
          <li>Indexing is now incremental — unchanged files are skipped.</li>
          <li>Settings descriptions wrap at the measure instead of the stage edge.</li>
        </ul>
        <blockquote>Nothing here breaks existing configs; defaults only changed where they were wrong.</blockquote>
        <pre>
          <code>{`kumi sync --incremental\nkumi doctor`}</code>
        </pre>
      </Prose>
      <div className="flex flex-wrap items-center gap-2">
        {SIZES.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={size === value}
            onClick={() => setSize(value)}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {value}
          </button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          TYPE {size.toUpperCase()}
        </span>
      </div>
    </div>
  )
}
