import * as React from "react"

import { ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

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
          className="inline-flex items-center gap-1 rounded px-0.5 outline-none transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted motion-reduce:transition-none"
        >
          <ChevronRightIcon className={cn("size-3.5 text-muted-foreground transition-transform duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none", open && "rotate-90")} />
          <span className="text-muted-foreground">[{value.length}]</span>
        </button>
        <span
          inert={!open}
          data-open={open || undefined}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
            open
              ? "opacity-100 [grid-template-rows:1fr] [visibility:visible]"
              : "pointer-events-none opacity-0 [grid-template-rows:0fr] [visibility:hidden]",
          )}
        >
          <span className="block min-h-0 overflow-hidden pl-5">
            {value.map((item, index) => (
              <span key={index} className="block">
                <JsonValue value={item} depth={depth + 1} />
                {index < value.length - 1 ? <span className="text-muted-foreground">,</span> : null}
              </span>
            ))}
          </span>
        </span>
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
          className="inline-flex items-center gap-1 rounded px-0.5 outline-none transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted motion-reduce:transition-none"
        >
          <ChevronRightIcon className={cn("size-3.5 text-muted-foreground transition-transform duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none", open && "rotate-90")} />
          <span className="text-muted-foreground">{"{...}"}</span>
        </button>
        <span
          inert={!open}
          data-open={open || undefined}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
            open
              ? "opacity-100 [grid-template-rows:1fr] [visibility:visible]"
              : "pointer-events-none opacity-0 [grid-template-rows:0fr] [visibility:hidden]",
          )}
        >
          <span className="block min-h-0 overflow-hidden pl-5">
            {entries.map(([entryKey, entryValue], index) => (
              <span key={entryKey} className="block">
                <span className="text-foreground">"{entryKey}"</span>
                <span className="text-muted-foreground">: </span>
                <JsonValue value={entryValue} depth={depth + 1} />
                {index < entries.length - 1 ? <span className="text-muted-foreground">,</span> : null}
              </span>
            ))}
          </span>
        </span>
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
      <pre className="max-h-80 overflow-auto overscroll-contain px-4 py-3 font-dotmatrix text-xs leading-relaxed">
        <JsonValue value={data} depth={0} />
      </pre>
    </div>
  )
}

export { JsonViewer }
