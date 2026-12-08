import * as React from "react"

import { ChevronRightIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

function JsonValue({ value, depth }: { value: unknown; depth: number }) {
  const [open, setOpen] = React.useState(depth < 2)

  if (value === null) return <span className="text-muted-foreground">null</span>
  if (typeof value === "string")
    return <span className="break-all text-rx-emerald">"{value}"</span>
  if (typeof value === "number") return <span className="text-rx-amber">{value}</span>
  if (typeof value === "boolean") return <span className="text-rx-sky">{String(value)}</span>

  if (Array.isArray(value)) {
    if (value.length === 0) return <span className="text-muted-foreground">[]</span>
    return (
      <span>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded"
        >
          <ChevronRightIcon className={cn("size-3.5 text-muted-foreground transition-transform duration-300 ease-[var(--ease-smooth)]", open && "rotate-90")} />
          <span className="text-muted-foreground">[{value.length}]</span>
        </button>
        {open ? (
          <span className="block pl-5">
            {value.map((item, index) => (
              <span key={index} className="block">
                <JsonValue value={item} depth={depth + 1} />
                {index < value.length - 1 ? <span className="text-muted-foreground">,</span> : null}
              </span>
            ))}
          </span>
        ) : null}
      </span>
    )
  }

  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
    if (entries.length === 0) return <span className="text-muted-foreground">{"{}"}</span>
    return (
      <span>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded"
        >
          <ChevronRightIcon className={cn("size-3.5 text-muted-foreground transition-transform duration-300 ease-[var(--ease-smooth)]", open && "rotate-90")} />
          <span className="text-muted-foreground">{"{...}"}</span>
        </button>
        {open ? (
          <span className="block pl-5">
            {entries.map(([entryKey, entryValue], index) => (
              <span key={entryKey} className="block">
                <span className="text-foreground">"{entryKey}"</span>
                <span className="text-muted-foreground">: </span>
                <JsonValue value={entryValue} depth={depth + 1} />
                {index < entries.length - 1 ? <span className="text-muted-foreground">,</span> : null}
              </span>
            ))}
          </span>
        ) : null}
      </span>
    )
  }

  return <span className="text-muted-foreground">{String(value)}</span>
}

function JsonViewer({
  data,
  title,
  className,
}: {
  data: unknown
  title?: string
  className?: string
}) {
  return (
    <div
      data-slot="json-viewer"
      className={cn("w-full max-w-xl overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]", className)}
    >
      {title ? (
        <p className="px-4 pt-3 text-sm font-normal text-foreground">{title}</p>
      ) : null}
      <pre className="max-h-80 overflow-auto px-4 py-3 font-dotmatrix text-xs leading-relaxed">
        <JsonValue value={data} depth={0} />
      </pre>
    </div>
  )
}

export { JsonViewer }
