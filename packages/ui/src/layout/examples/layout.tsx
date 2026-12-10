import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Layout } from "@kumi/ui/layout"

type Arrangement = "stacked" | "sidebar" | "sidebar-right"

export default function LayoutExample() {
  const [arrangement, setArrangement] = React.useState<Arrangement>("sidebar")
  const [showSidebar, setShowSidebar] = React.useState(true)
  const [bordered, setBordered] = React.useState(true)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Layout arrangement">
        {(["stacked", "sidebar", "sidebar-right"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={arrangement === value ? "default" : "secondary"}
            aria-pressed={arrangement === value}
            onClick={() => setArrangement(value)}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
        <Button
          type="button"
          size="sm"
          variant={showSidebar ? "default" : "secondary"}
          aria-pressed={showSidebar}
          onClick={() => setShowSidebar((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Sidebar {showSidebar ? "on" : "off"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant={bordered ? "default" : "secondary"}
          aria-pressed={bordered}
          onClick={() => setBordered((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Border {bordered ? "on" : "off"}
        </Button>
      </div>
      <Layout
        arrangement={arrangement}
        variant={bordered ? "bordered" : "default"}
        header={
          <>
            <span className="text-sm font-normal text-foreground">Workspace</span>
            <span className="ml-auto font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
              #A013F
            </span>
          </>
        }
        sidebar={
          showSidebar ? (
            <nav aria-label="Workspace" className="flex flex-col gap-2 text-sm font-normal">
              <span className="text-foreground">Overview</span>
              <span className="text-muted-foreground">Runs</span>
              <span className="text-muted-foreground">Settings</span>
            </nav>
          ) : undefined
        }
        aside={
          <p className="text-sm font-normal text-muted-foreground">
            Aside slot - detail that belongs beside the main column.
          </p>
        }
        footer={
          <span className="font-dotmatrix text-xs tracking-wider uppercase">
            Footer - region slots stay put while main scrolls
          </span>
        }
      >
        <div className="flex flex-col gap-2">
          <p className="text-sm font-normal text-foreground">Main column</p>
          <p className="text-sm font-normal text-muted-foreground">
            Header, sidebar, aside and footer are named slots. On narrow
            screens the side regions stack above the main column.
          </p>
        </div>
      </Layout>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Arrangement {arrangement} - sidebar {showSidebar ? "on" : "off"}
      </p>
    </div>
  )
}
