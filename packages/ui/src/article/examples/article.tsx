import * as React from "react"

import {
  Article,
  ArticleFooter,
  ArticleHeader,
  ArticleMeta,
  ArticleTitle,
} from "@kumi/ui/article"
import { Badge } from "@kumi/ui/badge"

type Variant = "default" | "quiet"

const VARIANTS: Variant[] = ["default", "quiet"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function ArticleDemo() {
  const [variant, setVariant] = React.useState<Variant>("default")
  const loop = useLivingLoop(() =>
    setVariant((value) => (value === "default" ? "quiet" : "default")),
  )

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 flex-col gap-3">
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
        {VARIANTS.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
            className="inline-flex h-7 min-h-11 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-[background-color,color,border-color] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:min-h-7"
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
