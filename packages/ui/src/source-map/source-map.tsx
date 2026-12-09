import * as React from "react"
import { cn } from "@kumi/utils"

interface SourceMapField {
  id: string
  label: string
  value: string | null
  snippet?: string
}

function SourceMap({
  documentTitle = "Source document",
  documentBody,
  fields,
  className,
}: {
  documentTitle?: string
  documentBody: string
  fields: SourceMapField[]
  className?: string
}) {
  const [activeId, setActiveId] = React.useState(fields[0]?.id ?? "")
  const active = fields.find((f) => f.id === activeId)

  const highlighted = React.useMemo(() => {
    const snippet = active?.snippet
    if (!snippet) return documentBody
    const idx = documentBody.indexOf(snippet)
    if (idx < 0) return documentBody
    return (
      <>
        {documentBody.slice(0, idx)}
        <mark className="rounded-sm bg-foreground/15 px-1 py-0.5 text-foreground shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_30%,transparent)]">
          {snippet}
        </mark>
        {documentBody.slice(idx + snippet.length)}
      </>
    )
  }, [active?.snippet, documentBody])

  return (
    <section
      data-slot="source-map"
      aria-label="Source provenance map"
      className={cn(
        "grid w-full max-w-2xl gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] md:grid-cols-2",
        className,
      )}
    >
      <div className="grid gap-1.5 content-start">
        <p className="text-micro mb-1">Extracted schema</p>
        {fields.map((field) => {
          const selected = field.id === activeId
          const missing = field.value === null
          return (
            <button
              key={field.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveId(field.id)}
              className={cn(
                "flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                selected
                  ? "bg-muted/80 shadow-[var(--shadow-surface)]"
                  : "bg-muted/35 hover:bg-muted/55",
              )}
            >
              <span className="font-dotmatrix text-muted-foreground uppercase">
                {field.label}
              </span>
              <span className={missing ? "font-dotmatrix text-muted-foreground/75" : "text-foreground"}>
                {field.value ?? "Not in input"}
              </span>
            </button>
          )
        })}
      </div>

      <div className="rounded-xl bg-muted/40 p-3">
        <p className="text-micro">{documentTitle}</p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {highlighted}
        </p>
      </div>
    </section>
  )
}

export { SourceMap }
export type { SourceMapField }
