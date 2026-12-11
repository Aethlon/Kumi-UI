import * as React from "react"
import {
  CheckIcon as Check,
  CopyIcon as Copy,
  ListIcon as ListBullets,
  SearchIcon as MagnifyingGlass,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { propsInspectorVariants, type PropsInspectorVariantProps } from "./props-inspector.variants"
import type { PropsInspectorProps, PropsInspectorRow } from "./props-inspector.types"

function PropsInspector({
  title = "Props",
  rows = [],
  emptyLabel = "No props to inspect.",
  searchPlaceholder = "Filter props…",
  selectedId,
  onRowSelect,
  onCopyValue,
  className,
  variant,
  size = "md",
  ...props
}: PropsInspectorProps & PropsInspectorVariantProps) {
  const [query, setQuery] = React.useState("")
  const [selected, setSelected] = React.useState<string | undefined>(selectedId)
  const [copiedId, setCopiedId] = React.useState<string | undefined>(undefined)
  const copyTimer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => {
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
  }, [])

  React.useEffect(() => {
    if (selectedId !== undefined) setSelected(selectedId)
  }, [selectedId])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((r) => r.name.toLowerCase().includes(q) || r.type.toLowerCase().includes(q) || r.value.toLowerCase().includes(q))
  }, [rows, query])

  const selectedRow = filtered.find((r) => r.id === selected) ?? rows.find((r) => r.id === selected)

  async function copyRow(row: PropsInspectorRow) {
    onCopyValue?.(row)
    try {
      await navigator.clipboard?.writeText(row.value)
    } catch {
      /* clipboard unavailable */
    }
    setCopiedId(row.id)
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopiedId(undefined), 1600)
  }

  return (
    <div data-slot="props-inspector" className={cn(propsInspectorVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3.5">
        <ListBullets size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground">{rows.length} PROPS</span>
      </div>

      <div className="px-4">
        <div className="relative">
          <MagnifyingGlass size={14} weight="light" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={searchPlaceholder} aria-label="Filter props" className="min-h-11 pl-8" />
        </div>
      </div>

      <div className="px-3 pb-1">
        <div className="max-h-72 overflow-auto overscroll-contain rounded-lg border border-border/35 bg-background/60">
          {filtered.length === 0 ? (
            <p className="px-3 py-4 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
          ) : (
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border/35">
                  <th scope="col" className="px-3 py-2 text-left text-xs font-normal text-muted-foreground">Prop</th>
                  <th scope="col" className="px-3 py-2 text-left text-xs font-normal text-muted-foreground">Type</th>
                  <th scope="col" className="px-3 py-2 text-left text-xs font-normal text-muted-foreground">Value</th>
                  <th scope="col" className="px-3 py-2 text-right text-xs font-normal text-muted-foreground">Req.</th>
                  <th scope="col" className="px-2 py-2 text-right text-xs font-normal text-muted-foreground"><span className="sr-only">Copy</span></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => {
                  const isSelected = selected === row.id
                  return (
                    <tr
                      key={row.id}
                      tabIndex={0}
                      onClick={() => { setSelected(row.id); onRowSelect?.(row) }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault()
                          setSelected(row.id)
                          onRowSelect?.(row)
                        }
                      }}
                      aria-selected={isSelected}
                      data-selected={isSelected ? "true" : "false"}
                      className={cn(
                        "cursor-pointer border-b border-border/25 transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] outline-none last:border-b-0 hover:bg-accent/70 focus-visible:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset motion-reduce:transition-none",
                        isSelected && "bg-accent/80",
                      )}
                    >
                      <td className="px-3 py-2 font-normal whitespace-nowrap text-foreground">{row.name}</td>
                      <td className="px-3 py-2 font-dotmatrix text-xs whitespace-nowrap text-rx-sky">{row.type}</td>
                      <td className="max-w-44 px-3 py-2">
                        <span title={row.value} className="block truncate font-dotmatrix text-xs text-foreground/90">{row.value}</span>
                        {row.description ? <span className="block truncate text-xs font-normal text-muted-foreground">{row.description}</span> : null}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {row.required ? (
                          <Badge variant="outline" className="font-dotmatrix text-xs text-rx-amber">required</Badge>
                        ) : (
                          <span className="font-dotmatrix text-xs text-muted-foreground">optional</span>
                        )}
                      </td>
                      <td className="px-2 py-1.5 text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          className="min-h-11 min-w-11"
                          aria-label={`Copy ${row.name} value`}
                          onClick={(e) => { e.stopPropagation(); void copyRow(row) }}
                        >
                          {copiedId === row.id
                            ? <Check size={13} weight="light" aria-hidden="true" className="text-rx-emerald" />
                            : <Copy size={13} weight="light" aria-hidden="true" />}
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <p aria-live="polite" className="px-4 pb-3.5 font-dotmatrix text-xs text-muted-foreground">
        {selectedRow ? `SELECTED / ${selectedRow.name} : ${selectedRow.type}` : "NO PROP SELECTED"}
      </p>
    </div>
  )
}

export { PropsInspector }
