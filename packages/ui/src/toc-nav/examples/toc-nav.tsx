import * as React from "react"

import { TocNav, type TocNavItem } from "@kumi/ui/toc-nav"

const ITEMS: TocNavItem[] = [
  { id: "install", label: "Install", level: 1 },
  { id: "usage", label: "Usage", level: 1 },
  { id: "variants", label: "Variants", level: 2 },
  { id: "accessibility", label: "Accessibility", level: 2 },
]

export default function TocNavDemo() {
  const [current, setCurrent] = React.useState("install")
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <TocNav items={ITEMS} activeId={current} onSelect={(item) => setCurrent(item.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        HEADING / #{current}
      </p>
    </div>
  )
}
