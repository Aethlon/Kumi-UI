import { useState } from "react"

import { Portal } from "@kumi/ui/portal"
import { Button } from "@kumi/ui/button"
import { XIcon } from "@kumi/icons"

export default function PortalExample() {
  const [open, setOpen] = useState(false)
  const [inHost, setInHost] = useState(false)
  const [count, setCount] = useState(0)

  return (
    <div className="grid w-full gap-4 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? "Close portal" : "Open portal"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          aria-pressed={inHost}
          onClick={() => setInHost((value) => !value)}
        >
          Target: {inHost ? "demo host" : "body"}
        </Button>
      </div>
      <div
        id="portal-demo-host"
        className="grid min-h-24 place-items-center rounded-lg border border-dashed border-border/35 bg-muted/30 p-4 text-sm font-normal text-muted-foreground"
      >
        Demo host - portalled content lands here when target is on
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        PORTAL STATE: {open ? "OPEN" : "CLOSED"} / CLICKS INSIDE: {count}
      </p>
      {open ? (
        <Portal target={inHost ? "#portal-demo-host" : undefined}>
          <div className="fixed right-4 bottom-4 z-50 grid w-[min(20rem,calc(100vw-2rem))] gap-3 rounded-2xl border border-border/35 bg-card p-4 text-foreground shadow-[var(--shadow-modal)]">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-normal">Rendered through a portal</p>
              <Button size="icon-sm" variant="ghost" aria-label="Close portal panel" onClick={() => setOpen(false)}>
                <XIcon aria-hidden />
              </Button>
            </div>
            <p className="text-sm font-normal text-muted-foreground">
              DOM location is independent of this React tree - ideal for toasts and dialogs.
            </p>
            <Button size="sm" variant="outline" onClick={() => setCount((value) => value + 1)}>
              Click inside portal ({count})
            </Button>
          </div>
        </Portal>
      ) : null}
    </div>
  )
}
