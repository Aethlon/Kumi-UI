import { useState } from "react"

import { Badge } from "@kumi/ui/badge"
import {
  Article,
  ArticleFooter,
  ArticleHeader,
  ArticleMeta,
  ArticleTitle,
} from "@kumi/ui/article"

type Variant = "default" | "quiet"

export default function ArticleDemo() {
  const [variant, setVariant] = useState<Variant>("default")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <Article variant={variant}>
        <ArticleHeader>
          <ArticleTitle>Indexing now skips unchanged files</ArticleTitle>
          <ArticleMeta>
            <span>J. MARIN</span>
            <span aria-hidden="true">·</span>
            <span>DEC 10, 2026</span>
            <span aria-hidden="true">·</span>
            <span>3 MIN READ</span>
          </ArticleMeta>
        </ArticleHeader>
        <p className="mt-4 text-sm font-normal text-muted-foreground">
          Incremental sync hashes each file and only re-indexes what changed, so a warm cache
          finishes in seconds instead of minutes.
        </p>
        <ArticleFooter>
          <Badge variant="outline" className="font-dotmatrix">
            RELEASE 0.4
          </Badge>
          <Badge variant="secondary" className="font-dotmatrix">
            INDEXING
          </Badge>
        </ArticleFooter>
      </Article>
      <div className="flex flex-wrap items-center gap-2">
        {(["default", "quiet"] as Variant[]).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {value}
          </button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          SHELL {variant.toUpperCase()}
        </span>
      </div>
    </div>
  )
}
