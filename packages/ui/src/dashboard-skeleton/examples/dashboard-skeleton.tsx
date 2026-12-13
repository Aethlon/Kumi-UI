import * as React from "react"

import { Button } from "@kumi/ui/button"

import { DashboardSkeleton } from "@kumi/ui/dashboard-skeleton"

function DashboardSkeletonExample() {
  const [sidebar, setSidebar] = React.useState(true)
  const [density, setDensity] = React.useState<"sm" | "md">("md")

  return (
    <div className="flex w-full flex-col gap-4">
      <DashboardSkeleton sidebar={sidebar} size={density} />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setSidebar((value) => !value)}
          aria-pressed={sidebar}
          className="min-h-11 sm:min-h-9"
        >
          Sidebar {sidebar ? "on" : "off"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setDensity((value) => (value === "md" ? "sm" : "md"))}
          className="min-h-11 sm:min-h-9"
        >
          Density: {density}
        </Button>
      </div>
    </div>
  )
}

export default DashboardSkeletonExample
