import { useState } from "react"

import { ExpandAll } from "@kumi/ui/expand-all"

const GROUPS = [
  { name: "Platform", items: ["API", "Worker"] },
  { name: "Design", items: ["Tokens", "Icons"] },
]

export default function ExpandAllExample() {
  const [open, setOpen] = useState<string[]>(["Platform"])

  function expandAll() {
    setOpen(GROUPS.map((group) => group.name))
  }

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ExpandAll onExpand={expandAll} expandedCount={open.length} totalCount={GROUPS.length} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          OPEN · {open.length}/{GROUPS.length}
        </span>
      </div>
      <div className="grid min-w-0 gap-1">
        {GROUPS.map((group) => (
          <div
            key={group.name}
            className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground"
          >
            <button
              type="button"
              aria-expanded={open.includes(group.name)}
              onClick={() =>
                setOpen((prev) =>
                  prev.includes(group.name)
                    ? prev.filter((name) => name !== group.name)
                    : [...prev, group.name],
                )
              }
              className="rounded-md px-1 py-0.5 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {group.name}
            </button>
            {open.includes(group.name) ? (
              <ul className="mt-1 grid gap-0.5 pl-4 text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}
