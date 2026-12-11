import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { Badge } from "../badge/badge"
import { CodeBlock } from "../code-block/code-block"
import { cn } from "@kumi/utils"

const yamlViewVariants = cva(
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

export interface YamlViewProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">,
    VariantProps<typeof yamlViewVariants> {
  data?: unknown
  code?: string
  filename?: string
  title?: string
  className?: string
}

function yamlScalar(value: unknown): string {
  if (value === null || value === undefined) return "null"
  if (typeof value === "boolean" || typeof value === "number") return String(value)
  const text = String(value)
  if (text === "" || /[:#\n]|^\s|-$/.test(text) || /^(true|false|null|~)$/i.test(text)) {
    return JSON.stringify(text)
  }
  return text
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function toYamlLines(value: unknown, indent: number): string[] {
  const pad = "  ".repeat(indent)
  if (Array.isArray(value)) {
    if (value.length === 0) return [`${pad}[]`]
    return value.flatMap((item) => {
      if (isPlainObject(item) || Array.isArray(item)) {
        const lines = toYamlLines(item, indent + 1)
        const first = lines[0] as string
        return [
          `${pad}- ${first.trimStart()}`,
          ...lines.slice(1),
        ]
      }
      return [`${pad}- ${yamlScalar(item)}`]
    })
  }
  if (isPlainObject(value)) {
    const entries = Object.entries(value)
    if (entries.length === 0) return [`${pad}{}`]
    return entries.flatMap(([key, child]) => {
      if (isPlainObject(child) || Array.isArray(child)) {
        const childEmpty = Array.isArray(child) ? child.length === 0 : Object.keys(child).length === 0
        if (childEmpty) return [`${pad}${key}: ${Array.isArray(child) ? "[]" : "{}"}`]
        return [`${pad}${key}:`, ...toYamlLines(child, indent + 1)]
      }
      return [`${pad}${key}: ${yamlScalar(child)}`]
    })
  }
  return [`${pad}${yamlScalar(value)}`]
}

function formatYaml(data: unknown, code?: string): string {
  if (code !== undefined) return code
  return toYamlLines(data ?? {}, 0).join("\n")
}

function YamlView({
  data,
  code,
  filename = "config.yaml",
  title,
  density,
  className,
  ...props
}: YamlViewProps) {
  const text = formatYaml(data, code)
  const lineCount = text === "" ? 0 : text.split("\n").length

  return (
    <div data-slot="yaml-view" data-lines={lineCount} className={cn(yamlViewVariants({ density }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title ?? filename}</p>
        <Badge variant="outline" className="shrink-0 font-dotmatrix">
          YAML
        </Badge>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span key={lineCount} className="s02-check-pop inline-block">
            {lineCount} LINES
          </span>
        </span>
      </div>
      <div key={text} data-slot="yaml-view-body" className="s02-pop-in min-w-0 overflow-x-auto overscroll-contain">
        <CodeBlock
          code={text}
          filename={filename}
          language="yaml"
          showLineNumbers={false}
          className="max-w-none overflow-hidden rounded-lg border border-border/35 bg-muted/40 shadow-none"
        />
      </div>
    </div>
  )
}

export { YamlView, yamlViewVariants }
