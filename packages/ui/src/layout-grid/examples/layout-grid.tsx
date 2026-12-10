import { useState } from "react"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { LayoutGrid, LayoutGridItem } from "@kumi/ui/layout-grid"

type Pattern = "three" | "four" | "twelve"

const PATTERNS: { value: Pattern; label: string }[] = [
  { value: "three", label: "Three" },
  { value: "four", label: "Four" },
  { value: "twelve", label: "12-col" },
]

const CELLS = ["Alpha", "Bravo", "Charlie", "Delta", "Echo", "Foxtrot"]

export default function LayoutGridDemo() {
  const [pattern, setPattern] = useState<Pattern>("three")
  const [activeCell, setActiveCell] = useState("Alpha")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {PATTERNS.map((option) => (
          <Button
            key={option.value}
            type="button"
            size="sm"
            variant={pattern === option.value ? "default" : "outline"}
            aria-pressed={pattern === option.value}
            onClick={() => setPattern(option.value)}
          >
            {option.label}
          </Button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Active / {activeCell}
        </span>
      </div>
      <LayoutGrid variant={pattern}>
        {CELLS.map((cell, index) => (
          <LayoutGridItem
            key={cell}
            active={activeCell === cell}
            span={pattern === "twelve" ? (index === 0 ? "8" : "4") : undefined}
            onClick={() => setActiveCell(cell)}
            className="cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate">{cell}</span>
              <Badge variant="outline" className="font-dotmatrix">
                A0{index + 1}
              </Badge>
            </div>
            <p className="mt-1 text-sm font-normal text-muted-foreground">
              Panel cell in the {pattern} pattern.
            </p>
          </LayoutGridItem>
        ))}
      </LayoutGrid>
    </div>
  )
}
