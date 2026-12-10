import { useState } from "react"

import { PageHeader } from "@kumi/ui/page-header"
import { Button } from "@kumi/ui/button"
import { ChevronRightIcon } from "@kumi/icons"

export default function PageHeaderExample() {
  const [align, setAlign] = useState<"start" | "center">("start")
  const [surface, setSurface] = useState<"default" | "muted" | "borderless">("default")
  const [tab, setTab] = useState("Overview")

  return (
    <div className="grid w-full gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant={align === "start" ? "default" : "outline"} aria-pressed={align === "start"} onClick={() => setAlign("start")}>
          Start
        </Button>
        <Button size="sm" variant={align === "center" ? "default" : "outline"} aria-pressed={align === "center"} onClick={() => setAlign("center")}>
          Center
        </Button>
        <Button size="sm" variant="ghost" aria-pressed={surface === "muted"} onClick={() => setSurface(surface === "muted" ? "default" : "muted")}>
          Toggle muted surface
        </Button>
      </div>
      <PageHeader
        align={align}
        surface={surface}
        eyebrow="Workspace / Runs"
        title="Agent runs"
        description="Live runs, completed work, and anything that needs your attention."
        meta="LAST UPDATED 08:42 - 12 RUNNING"
        breadcrumbs={
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm font-normal text-muted-foreground">
            <a href="#runs" onClick={(event) => event.preventDefault()} className="hover:text-foreground">Workspace</a>
            <ChevronRightIcon aria-hidden />
            <span aria-current="page" className="text-foreground">Runs</span>
          </nav>
        }
        actions={
          <>
            <Button variant="outline" size="sm">Export</Button>
            <Button size="sm">New run</Button>
          </>
        }
      >
        <nav aria-label="Run views" className="flex flex-wrap gap-1">
          {["Overview", "Live", "Done", "Failed"].map((name) => (
            <Button key={name} size="sm" variant={tab === name ? "default" : "ghost"} aria-pressed={tab === name} onClick={() => setTab(name)}>
              {name}
            </Button>
          ))}
        </nav>
      </PageHeader>
      <p className="px-4 font-dotmatrix text-xs text-muted-foreground">ACTIVE TAB: {tab.toUpperCase()}</p>
    </div>
  )
}
