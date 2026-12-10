import { useState } from "react"

import { MasonryGrid } from "@kumi/ui/masonry-grid"
import { Button } from "@kumi/ui/button"

const heights = [3, 6, 4, 8, 5, 7, 4, 6]

export default function MasonryGridExample() {
  const [columns, setColumns] = useState<"2" | "3" | "4">("3")
  const [count, setCount] = useState(5)

  return (
    <div className="grid w-full gap-3 p-1">
      <div className="flex flex-wrap items-center gap-2">
        {(["2", "3", "4"] as const).map((value) => (
          <Button key={value} size="sm" variant={columns === value ? "default" : "outline"} aria-pressed={columns === value} onClick={() => setColumns(value)}>
            {value} columns
          </Button>
        ))}
        <Button size="sm" variant="ghost" onClick={() => setCount((value) => Math.min(heights.length, value + 1))} disabled={count >= heights.length}>
          Add card
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setCount((value) => Math.max(1, value - 1))} disabled={count <= 1}>
          Remove card
        </Button>
      </div>
      <MasonryGrid columns={columns} gap="md">
        {heights.slice(0, count).map((lines, index) => (
          <div key={index} className="rounded-lg border border-border/35 bg-card p-3 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent/50">
            <p className="text-sm font-normal text-foreground">Card {index + 1}</p>
            <p className="mt-1 text-sm font-normal text-muted-foreground">
              {"Variable-height masonry content. ".repeat(lines)}
            </p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">H-{lines * 12}PX</p>
          </div>
        ))}
      </MasonryGrid>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {count} CARDS / {columns} COLUMNS
      </p>
    </div>
  )
}
