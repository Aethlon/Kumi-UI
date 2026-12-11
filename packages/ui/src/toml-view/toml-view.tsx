import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { Badge } from "../badge/badge"
import { CodeBlock } from "../code-block/code-block"
import { cn } from "@kumi/utils"

const tomlViewVariants = cva(
  "flex w-full min-w-0 max-w-xl flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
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

export interface TomlViewProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">,
    VariantProps<typeof tomlViewVariants> {
  data?: unknown
  code?: string
  filename?: string
  title?: string
  className?: string
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function tomlValue(value: unknown): string {
  if (value === null || value === undefined) return '""'
  if (typeof value === "string") return JSON.stringify(value)
  if (typeof value === "number" || typeof value === "boolean") return String(value)
  if (Array.isArray(value)) return `[${value.map(tomlValue).join(", ")}]`
  return JSON.stringify(value)
}

function toTomlLines(data: Record<string, unknown>): string[] {
  const lines: string[] = []
  const tables: Array<[string, Record<string, unknown>]> = []

  for (const [key, value] of Object.entries(data)) {
    if (isPlainObject(value)) tables.push([key, value])
    else lines.push(`${key} = ${tomlValue(value)}`)
  }

  for (const [path, table] of tables) {
    if (lines.length > 0) lines.push("")
    lines.push(`[${path}]`)
    for (const [key, value] of Object.entries(table)) {
      if (isPlainObject(value)) {
        lines.push("")
        lines.push(`[${path}.${key}]`)
        for (const [nestedKey, nestedValue] of Object.entries(value)) {
          if (!isPlainObject(nestedValue)) {
            lines.push(`${nestedKey} = ${tomlValue(nestedValue)}`)
          }
        }
      } else {
        lines.push(`${key} = ${tomlValue(value)}`)
      }
    }
  }

  return lines
}

function formatToml(data: unknown, code?: string): string {
  if (code !== undefined) return code
  if (!isPlainObject(data)) return ""
  return toTomlLines(data).join("\n")
}

function TomlView({
  data,
  code,
  filename = "config.toml",
  title,
  density,
  className,
  ...props
}: TomlViewProps) {
  const text = formatToml(data, code)
  const lineCount = text === "" ? 0 : text.split("\n").length

  return (
    <div data-slot="toml-view" data-lines={lineCount} className={cn(tomlViewVariants({ density }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title ?? filename}</p>
        <Badge variant="outline" className="shrink-0 font-dotmatrix">
          TOML
        </Badge>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span key={lineCount} className="s02-check-pop inline-block">
            {lineCount} LINES
          </span>
        </span>
      </div>
      <div key={text} data-slot="toml-view-body" className="s02-pop-in min-w-0 overflow-x-auto overscroll-contain">
        <CodeBlock
          code={text}
          filename={filename}
          language="toml"
          showLineNumbers={false}
          className="max-w-none overflow-hidden rounded-lg border border-border/35 bg-muted/40 shadow-none"
        />
      </div>
    </div>
  )
}

export { TomlView, tomlViewVariants }
