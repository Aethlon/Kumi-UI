import * as React from "react"

import { SectionNav, type SectionNavSection } from "@kumi/ui/section-nav"

const SECTIONS: SectionNavSection[] = [
  { id: "getting-started", label: "Getting started", description: "Install and first run" },
  { id: "configuration", label: "Configuration", description: "Tokens and themes" },
  { id: "api", label: "API reference", description: "Props and variants" },
]

export default function SectionNavDemo() {
  const [current, setCurrent] = React.useState("getting-started")
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <SectionNav title="Guide" sections={SECTIONS} activeId={current} onSelect={(section) => setCurrent(section.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SECTION / {current.toUpperCase()}
      </p>
    </div>
  )
}
