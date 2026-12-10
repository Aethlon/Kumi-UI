import { useState } from "react"

import { SectionFooter } from "@kumi/ui/section-footer"
import { Button } from "@kumi/ui/button"

export default function SectionFooterExample() {
  const [saved, setSaved] = useState(false)
  const [surface, setSurface] = useState<"default" | "muted">("default")

  return (
    <section aria-label="Section footer preview" className="grid w-full gap-3 p-1">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant={surface === "default" ? "default" : "outline"} aria-pressed={surface === "default"} onClick={() => setSurface("default")}>
          Default
        </Button>
        <Button size="sm" variant={surface === "muted" ? "default" : "outline"} aria-pressed={surface === "muted"} onClick={() => setSurface("muted")}>
          Muted
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setSaved(false)}>
          Reset
        </Button>
      </div>
      <SectionFooter
        surface={surface}
        note={saved ? "Section saved just now." : "You have unsaved changes in this section."}
        meta="SOURCE: RUNS API - UPDATED 08:42"
        actions={
          <>
            <Button variant="ghost" size="sm" disabled={saved}>Discard</Button>
            <Button size="sm" disabled={saved} onClick={() => setSaved(true)}>
              {saved ? "Saved" : "Save section"}
            </Button>
          </>
        }
      >
        <a href="#method" onClick={(event) => event.preventDefault()} className="text-sm font-normal text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
          Methodology
        </a>
        <a href="#exports" onClick={(event) => event.preventDefault()} className="text-sm font-normal text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
          Export data
        </a>
      </SectionFooter>
    </section>
  )
}
