import * as React from "react"
import { CheckIcon as Check, CopyIcon as Copy } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { SearchInput } from "../search-input/search-input"
import { SegmentedControl } from "../segmented-control/segmented-control"
import { cn } from "@kumi/utils"

const configViewerVariants = cva(
  "flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      density: {
        comfortable: "p-4",
        compact: "p-3",
      },
    },
    defaultVariants: { density: "comfortable" },
  },
)

export type ConfigValueType = "string" | "number" | "boolean" | "array" | "object"

export interface ConfigEntry {
  key: string
  value: string | number | boolean
  type?: ConfigValueType
  group?: string
  description?: string
}

export interface ConfigViewerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">,
    VariantProps<typeof configViewerVariants> {
  entries?: ConfigEntry[]
  config?: Record<string, unknown>
  title?: string
  className?: string
}

function inferType(value: unknown): ConfigValueType {
  if (Array.isArray(value)) return "array"
  if (typeof value === "number") return "number"
  if (typeof value === "boolean") return "boolean"
  if (typeof value === "object") return "object"
  return "string"
}

function flattenConfig(
  config: Record<string, unknown>,
  prefix = "",
  out: ConfigEntry[] = [],
): ConfigEntry[] {
  for (const [key, value] of Object.entries(config)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      flattenConfig(value as Record<string, unknown>, path, out)
    } else if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      out.push({ key: path, value, type: inferType(value), group: path.split(".")[0] })
    } else {
      out.push({ key: path, value: JSON.stringify(value), type: inferType(value), group: path.split(".")[0] })
    }
  }
  return out
}

function matchesQuery(entry: ConfigEntry, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    entry.key.toLowerCase().includes(q) ||
    String(entry.value).toLowerCase().includes(q) ||
    (entry.description ?? "").toLowerCase().includes(q)
  )
}

const TYPE_CHIP: Record<ConfigValueType, string> = {
  string: "bg-rx-sky/10 text-rx-sky",
  number: "bg-rx-amber/10 text-rx-amber",
  boolean: "bg-rx-violet/10 text-rx-violet",
  array: "bg-brand/10 text-brand",
  object: "bg-muted text-muted-foreground",
}

function ConfigViewer({
  entries: providedEntries,
  config,
  title = "Configuration",
  density,
  className,
  ...props
}: ConfigViewerProps) {
  const allEntries = React.useMemo<ConfigEntry[]>(
    () => providedEntries ?? (config ? flattenConfig(config) : []),
    [providedEntries, config],
  )
  const [query, setQuery] = React.useState("")
  const [group, setGroup] = React.useState("all")
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null)
  const [copiedAll, setCopiedAll] = React.useState(false)

  const groups = React.useMemo(() => {
    const seen: string[] = []
    for (const entry of allEntries) {
      if (entry.group && !seen.includes(entry.group)) seen.push(entry.group)
    }
    return seen
  }, [allEntries])

  const visible = allEntries.filter(
    (entry) =>
      (group === "all" || (entry.group ?? "") === group) && matchesQuery(entry, query),
  )

  React.useEffect(() => {
    if (!copiedKey) return
    const timer = window.setTimeout(() => setCopiedKey(null), 1600)
    return () => window.clearTimeout(timer)
  }, [copiedKey])

  React.useEffect(() => {
    if (!copiedAll) return
    const timer = window.setTimeout(() => setCopiedAll(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copiedAll])

  async function copyEntry(entry: ConfigEntry) {
    try {
      await navigator.clipboard.writeText(`${entry.key}=${String(entry.value)}`)
      setCopiedKey(entry.key)
    } catch {
      /* clipboard unavailable */
    }
  }

  async function copyAll() {
    const record: Record<string, string | number | boolean> = {}
    for (const entry of visible) record[entry.key] = entry.value
    try {
      await navigator.clipboard.writeText(JSON.stringify(record, null, 2))
      setCopiedAll(true)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div
      data-slot="config-viewer"
      data-count={visible.length}
      className={cn(configViewerVariants({ density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {visible.length} OF {allEntries.length}
        </span>
        <div className="ml-auto flex items-center gap-1.5">
          <SearchInput
            value={query}
            onValueChange={setQuery}
            placeholder="Search config"
            aria-label="Search configuration"
            className="max-w-40"
          />
          <Button
            variant="ghost"
            size="sm"
            className="min-h-11 px-3"
            onClick={() => void copyAll()}
            aria-label={copiedAll ? "Copied config JSON" : "Copy config JSON"}
            disabled={visible.length === 0}
          >
            {copiedAll ? (
              <Check size={14} weight="light" aria-hidden className="s02-check-pop text-brand" />
            ) : (
              <Copy size={14} weight="light" aria-hidden />
            )}
            {copiedAll ? "Copied" : "Copy JSON"}
          </Button>
        </div>
      </div>

      {groups.length > 1 ? (
        <SegmentedControl
          size="sm"
          aria-label="Filter by group"
          value={group}
          onValueChange={setGroup}
          options={[
            { value: "all", label: "All" },
            ...groups.map((name) => ({ value: name, label: name })),
          ]}
        />
      ) : null}

      <ul className="s02-list-in flex flex-col rounded-lg border border-border/35 bg-muted/40 px-3 py-1">
        {visible.map((entry) => {
          const type = entry.type ?? inferType(entry.value)
          const copied = copiedKey === entry.key
          return (
            <li
              key={entry.key}
              className="flex min-h-11 items-center gap-2.5 border-t border-border/35 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] first:border-t-0 motion-reduce:transition-none"
            >
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate font-dotmatrix text-xs text-foreground" title={entry.key}>
                  {entry.key}
                </span>
                {entry.description ? (
                  <span className="truncate text-xs font-normal text-muted-foreground" title={entry.description}>
                    {entry.description}
                  </span>
                ) : null}
              </span>
              <span
                className={cn(
                  "shrink-0 rounded-md px-1.5 py-0.5 font-dotmatrix text-[0.65rem]",
                  TYPE_CHIP[type],
                )}
              >
                {type}
              </span>
              <span
                className="max-w-40 truncate font-dotmatrix text-xs text-foreground/90"
                title={String(entry.value)}
              >
                {String(entry.value)}
              </span>
              <Button
                variant="ghost"
                size="icon-xs"
                className="min-h-11 min-w-11 shrink-0"
                onClick={() => void copyEntry(entry)}
                aria-label={copied ? `Copied ${entry.key}` : `Copy ${entry.key}`}
              >
                {copied ? (
                  <Check size={14} weight="light" aria-hidden className="s02-check-pop text-brand" />
                ) : (
                  <Copy size={14} weight="light" aria-hidden />
                )}
              </Button>
            </li>
          )
        })}
        {visible.length === 0 ? (
          <li className="py-4 text-center">
            <Badge variant="outline" className="font-dotmatrix">
              NO MATCHES
            </Badge>
            <p className="mt-2 text-sm font-normal text-muted-foreground">No config entries match.</p>
          </li>
        ) : null}
      </ul>
    </div>
  )
}

export { ConfigViewer, configViewerVariants }
