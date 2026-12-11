import * as React from "react"
import {
  ChevronRightIcon as CaretRight,
  LockSimpleIcon as LockSimple,
  LockOpenIcon as LockOpen,
} from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

const endpointCardVariants = cva(
  "flex min-h-11 w-full max-w-xl items-center gap-2.5 rounded-lg border border-border/35 bg-card px-3 py-2.5 text-left text-foreground shadow-[var(--shadow-surface)] transition-[background-color,box-shadow,transform,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      interactive: {
        true: "cursor-pointer outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted active:scale-[0.99]",
        false: "",
      },
      selected: {
        true: "ring-1 ring-brand/60",
        false: "",
      },
      deprecated: {
        true: "opacity-70",
        false: "",
      },
    },
    defaultVariants: { interactive: false, selected: false, deprecated: false },
  },
)

export type EndpointAuth = "bearer" | "apiKey" | "oauth" | "public" | "none"

export interface EndpointCardProps extends VariantProps<typeof endpointCardVariants> {
  method: string
  path: string
  summary?: string
  auth?: EndpointAuth
  deprecated?: boolean
  latencyMs?: number
  selected?: boolean
  onSelect?: () => void
  className?: string
}

const METHOD_CHIP: Record<string, string> = {
  GET: "bg-rx-emerald/10 text-rx-emerald",
  POST: "bg-brand/10 text-brand",
  PUT: "bg-rx-amber/10 text-rx-amber",
  PATCH: "bg-rx-violet/10 text-rx-violet",
  DELETE: "bg-rx-rose/10 text-rx-rose",
  HEAD: "bg-rx-sky/10 text-rx-sky",
  OPTIONS: "bg-muted text-muted-foreground",
}

const AUTH_LABEL: Record<EndpointAuth, string> = {
  bearer: "Bearer",
  apiKey: "API key",
  oauth: "OAuth",
  public: "Public",
  none: "No auth",
}

function EndpointCard({
  method,
  path,
  summary,
  auth = "bearer",
  deprecated = false,
  latencyMs,
  selected = false,
  onSelect,
  className,
}: EndpointCardProps) {
  const upper = method.toUpperCase()
  const classes = cn(
    endpointCardVariants({ interactive: Boolean(onSelect), selected, deprecated }),
    className,
  )
  const content = (
    <>
      <span
        className={cn(
          "w-14 shrink-0 rounded-md px-1.5 py-0.5 text-center font-dotmatrix text-xs",
          METHOD_CHIP[upper] ?? "bg-muted text-muted-foreground",
        )}
      >
        {upper}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <code className="truncate font-dotmatrix text-xs text-foreground" title={path}>
          {path}
        </code>
        {summary ? (
          <span className="truncate text-sm font-normal text-muted-foreground">{summary}</span>
        ) : null}
      </span>
      {latencyMs !== undefined ? (
        <span className="hidden shrink-0 font-dotmatrix text-xs text-muted-foreground sm:block">
          {latencyMs}ms
        </span>
      ) : null}
      <Badge
        variant={auth === "public" || auth === "none" ? "outline" : "secondary"}
        className="shrink-0 font-dotmatrix"
      >
        {auth === "public" || auth === "none" ? (
          <LockOpen size={12} weight="light" aria-hidden />
        ) : (
          <LockSimple size={12} weight="light" aria-hidden />
        )}
        {AUTH_LABEL[auth]}
      </Badge>
      {deprecated ? (
        <Badge variant="outline" className="shrink-0 font-dotmatrix text-rx-amber">
          Deprecated
        </Badge>
      ) : null}
      {selected ? <span className="sr-only">selected</span> : null}
      {onSelect ? (
        <CaretRight size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none" />
      ) : null}
    </>
  )

  if (onSelect) {
    return (
      <button
        type="button"
        data-slot="endpoint-card"
        className={classes}
        onClick={onSelect}
        aria-pressed={selected || undefined}
        aria-label={`${upper} ${path}${summary ? ` — ${summary}` : ""}`}
      >
        {content}
      </button>
    )
  }

  return (
    <article data-slot="endpoint-card" className={classes}>
      {content}
    </article>
  )
}

export { EndpointCard, endpointCardVariants }
