import * as React from "react"
import { ChevronRightIcon as CaretRight, CheckIcon as Check, CopyIcon as Copy } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { CodeBlock } from "../code-block/code-block"
import { SegmentedControl } from "../segmented-control/segmented-control"
import { cn } from "@kumi/utils"

const jsonViewVariants = cva(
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

export type JsonViewMode = "tree" | "raw"

export interface JsonViewProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">,
    VariantProps<typeof jsonViewVariants> {
  data?: unknown
  code?: string
  filename?: string
  title?: string
  defaultMode?: JsonViewMode
  className?: string
}

function formatJson(data: unknown, code?: string): string {
  if (code !== undefined) return code
  try {
    return JSON.stringify(data, null, 2) ?? "null"
  } catch {
    return String(data ?? "null")
  }
}

function primitiveClass(value: unknown) {
  if (value === null) return "text-muted-foreground"
  if (typeof value === "string") return "text-brand"
  if (typeof value === "number") return "text-rx-amber"
  if (typeof value === "boolean") return "text-rx-violet"
  return "text-foreground/90"
}

function primitiveText(value: unknown): string {
  if (typeof value === "string") return JSON.stringify(value)
  if (value === null) return "null"
  return String(value)
}

interface TreeNodeProps {
  label: string | null
  value: unknown
  path: string
  collapsed: Set<string>
  onToggle: (path: string) => void
}

function TreeNode({ label, value, path, collapsed, onToggle }: TreeNodeProps) {
  const isObject = typeof value === "object" && value !== null && !Array.isArray(value)
  const isArray = Array.isArray(value)
  const isOpen = !collapsed.has(path)

  if (!isObject && !isArray) {
    return (
      <div className="flex items-baseline gap-1.5 py-0.5">
        {label !== null ? (
          <span className="font-dotmatrix text-xs text-foreground/80">{JSON.stringify(label)}:</span>
        ) : null}
        <span className={cn("font-dotmatrix text-xs break-all", primitiveClass(value))}>
          {primitiveText(value)}
        </span>
      </div>
    )
  }

  const entries = isArray
    ? (value as unknown[]).map((item, index) => [String(index), item] as [string, unknown])
    : Object.entries(value as Record<string, unknown>)
  const summary = isArray ? `[${entries.length}]` : `{ ${entries.length} }`

  return (
    <div>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={`${isOpen ? "Collapse" : "Expand"} ${label ?? "root"}`}
        onClick={() => onToggle(path)}
        className="flex items-baseline gap-1.5 rounded px-0.5 py-0.5 outline-none transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted motion-reduce:transition-none"
      >
        <CaretRight
          size={12}
          weight="light"
          aria-hidden
          className={cn(
            "shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            isOpen && "rotate-90",
          )}
        />
        {label !== null ? (
          <span className="font-dotmatrix text-xs text-foreground/80">{JSON.stringify(label)}:</span>
        ) : null}
        <span className="font-dotmatrix text-xs text-muted-foreground">{summary}</span>
      </button>
      <div
        inert={!isOpen}
        data-open={isOpen || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
          isOpen
            ? "opacity-100 [grid-template-rows:1fr] [visibility:visible]"
            : "pointer-events-none opacity-0 [grid-template-rows:0fr] [visibility:hidden]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="ml-3 border-l border-border/35 pl-3">
            {entries.map(([key, child]) => (
              <TreeNode
                key={key}
                label={key}
                value={child}
                path={path ? `${path}.${key}` : key}
                collapsed={collapsed}
                onToggle={onToggle}
              />
            ))}
            {entries.length === 0 ? (
              <p className="py-0.5 font-dotmatrix text-xs text-muted-foreground">empty</p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

function JsonView({
  data,
  code,
  filename = "payload.json",
  title,
  defaultMode = "tree",
  density,
  className,
  ...props
}: JsonViewProps) {
  const hasData = data !== undefined
  const [mode, setMode] = React.useState<JsonViewMode>(hasData ? defaultMode : "raw")
  const [collapsed, setCollapsed] = React.useState<Set<string>>(new Set())
  const [copied, setCopied] = React.useState(false)
  const text = formatJson(data, code)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyJson() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      /* clipboard unavailable */
    }
  }

  function toggle(path: string) {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      return next
    })
  }

  return (
    <div data-slot="json-view" className={cn(jsonViewVariants({ density }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="truncate text-sm font-normal text-foreground">{title ?? filename}</p>
        <Badge variant="outline" className="font-dotmatrix">
          JSON
        </Badge>
        {hasData ? (
          <SegmentedControl
            size="sm"
            aria-label="JSON view mode"
            value={mode}
            onValueChange={(value) => setMode(value as JsonViewMode)}
            options={[
              { value: "tree", label: "Tree" },
              { value: "raw", label: "Raw" },
            ]}
          />
        ) : null}
        <Button
          variant="ghost"
          size="icon-xs"
          className="ml-auto min-h-11 min-w-11"
          onClick={() => void copyJson()}
          aria-label={copied ? "Copied JSON" : "Copy JSON"}
        >
          <span key={copied ? "copied" : "copy"} className="s02-pop-in inline-flex motion-reduce:animate-none">
            {copied ? (
              <Check size={14} weight="light" aria-hidden className="text-brand" />
            ) : (
              <Copy size={14} weight="light" aria-hidden />
            )}
          </span>
        </Button>
      </div>

      <div key={mode} data-mode={mode} className="s02-pop-in motion-reduce:animate-none">
        {mode === "tree" && hasData ? (
          <div className="overflow-x-auto overscroll-contain rounded-lg border border-border/35 bg-muted/40 px-3 py-2.5 font-dotmatrix">
            <TreeNode label={null} value={data} path="" collapsed={collapsed} onToggle={toggle} />
          </div>
        ) : (
          <CodeBlock
            code={text}
            showLineNumbers={false}
            className="max-w-none overflow-hidden rounded-lg border border-border/35 bg-muted/40 shadow-none"
          />
        )}
      </div>
    </div>
  )
}

export { JsonView, jsonViewVariants }
