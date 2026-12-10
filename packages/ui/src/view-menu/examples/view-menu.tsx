import * as React from "react"

import { ViewMenu } from "@kumi/ui/view-menu"

export default function ViewMenuDemo() {
  const [view, setView] = React.useState("list")

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <ViewMenu value={view} onValueChange={(value) => setView(value)} />
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          VIEW / {view.toUpperCase()}
        </p>
      </div>
      <div
        aria-hidden
        className={
          view === "list"
            ? "grid gap-1.5"
            : view === "cards"
              ? "grid grid-cols-3 gap-1.5"
              : view === "board"
                ? "grid grid-cols-3 gap-1.5"
                : "grid gap-1.5"
        }
      >
        {["RELAY-0420", "RELAY-0421", "RELAY-0422"].map((id) => (
          <div key={id} className="flex h-9 items-center rounded-lg border border-border/35 bg-card px-2.5">
            <span className="truncate font-dotmatrix text-xs text-muted-foreground">{id}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
