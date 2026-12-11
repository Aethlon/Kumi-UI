import * as React from "react"
import { ArrowSquareOutIcon as ArrowSquareOut, LockSimpleIcon as LockSimple } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

const apiCardVariants = cva(
  "flex w-full max-w-xl flex-col rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      density: {
        comfortable: "gap-3 p-4",
        compact: "gap-2.5 p-3",
      },
      deprecated: {
        true: "opacity-70",
        false: "",
      },
    },
    defaultVariants: { density: "comfortable", deprecated: false },
  },
)

export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD" | "OPTIONS"
export type ApiStability = "stable" | "beta" | "experimental"

export interface ApiCardProps extends VariantProps<typeof apiCardVariants> {
  name: string
  method: ApiMethod | string
  path: string
  description?: string
  version?: string
  tags?: string[]
  auth?: string
  stability?: ApiStability
  deprecated?: boolean
  onTry?: () => void
  onOpen?: () => void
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

const STABILITY_LABEL: Record<ApiStability, string> = {
  stable: "Stable",
  beta: "Beta",
  experimental: "Experimental",
}

function ApiCard({
  name,
  method,
  path,
  description,
  version,
  tags = [],
  auth,
  stability = "stable",
  deprecated = false,
  onTry,
  onOpen,
  density,
  className,
}: ApiCardProps) {
  const upper = method.toUpperCase()
  return (
    <article
      data-slot="api-card"
      data-method={upper}
      data-stability={deprecated ? "deprecated" : stability}
      className={cn(apiCardVariants({ density, deprecated }), "hover:border-border/60 motion-reduce:transition-none", className)}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="text-sm font-normal text-foreground">{name}</p>
        {deprecated ? (
          <Badge variant="outline" className="font-dotmatrix text-rx-amber">
            Deprecated
          </Badge>
        ) : (
          <Badge variant="outline" className="font-dotmatrix">
            {STABILITY_LABEL[stability]}
          </Badge>
        )}
        <span className="ml-auto flex items-center gap-1.5">
          {onOpen ? (
            <Button variant="ghost" size="sm" onClick={onOpen}>
              Docs
              <ArrowSquareOut size={14} weight="light" aria-hidden />
            </Button>
          ) : null}
          {onTry ? (
            <Button variant="secondary" size="sm" onClick={onTry}>
              Try it
            </Button>
          ) : null}
        </span>
      </div>

      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className={cn(
            "shrink-0 rounded-md px-1.5 py-0.5 font-dotmatrix text-xs",
            METHOD_CHIP[upper] ?? "bg-muted text-muted-foreground",
          )}
        >
          {upper}
        </span>
        <code className="min-w-0 truncate font-dotmatrix text-xs text-foreground/90" title={path}>
          {path}
        </code>
      </div>

      {description ? (
        <p className="text-sm font-normal text-muted-foreground">{description}</p>
      ) : null}

      <div className="flex flex-wrap items-center gap-1.5">
        {version ? (
          <Badge variant="outline" className="font-dotmatrix">
            {version}
          </Badge>
        ) : null}
        {auth ? (
          <Badge variant="secondary" className="font-dotmatrix">
            <LockSimple size={12} weight="light" aria-hidden />
            {auth}
          </Badge>
        ) : null}
        {tags.map((tag) => (
          <Badge key={tag} variant="ghost" className="font-dotmatrix text-muted-foreground">
            {tag}
          </Badge>
        ))}
      </div>
    </article>
  )
}

export { ApiCard, apiCardVariants }
