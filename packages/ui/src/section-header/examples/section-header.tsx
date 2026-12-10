import { useState } from "react"

import { SectionHeader } from "@kumi/ui/section-header"
import { Button } from "@kumi/ui/button"

export default function SectionHeaderExample() {
  const [align, setAlign] = useState<"start" | "center">("start")
  const [surface, setSurface] = useState<"default" | "muted" | "card">("default")
  const [filter, setFilter] = useState("All")

  return (
    <section aria-label="Recent runs preview" className="grid w-full gap-3 p-1">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant={align === "start" ? "default" : "outline"} aria-pressed={align === "start"} onClick={() => setAlign("start")}>
          Start
        </Button>
        <Button size="sm" variant={align === "center" ? "default" : "outline"} aria-pressed={align === "center"} onClick={() => setAlign("center")}>
          Center
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setSurface((value) => (value === "card" ? "default" : "card"))}>
          Toggle card surface
        </Button>
      </div>
      <SectionHeader
        align={align}
        surface={surface}
        eyebrow="Activity"
        title="Recent runs"
        description="Runs started in the last seven days."
        meta="42 RUNS - UPDATED 08:42"
        actions={<Button variant="outline" size="sm">View all</Button>}
      >
        <div className="flex flex-wrap gap-1" role="group" aria-label="Run filter">
          {["All", "Running", "Done", "Failed"].map((name) => (
            <Button key={name} size="sm" variant={filter === name ? "default" : "ghost"} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </Button>
          ))}
        </div>
      </SectionHeader>
      <p className="font-dotmatrix text-xs text-muted-foreground">FILTER: {filter.toUpperCase()}</p>
    </section>
  )
}
