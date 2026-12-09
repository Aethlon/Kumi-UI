import { ArrowsOutSimple, DownloadSimple, ImageSquare, Shuffle } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { generationCardVariants, generationCardToneVariants, type GenerationCardVariantProps } from "./generation-card.variants"
import type { GenerationCardProps } from "./generation-card.types"

function GenerationCard({
  className,
  variant,
  size,
  tone = "sky",
  prompt,
  seed,
  model,
  styleLabel,
  status = "ready",
  progress = 0,
  imageLabel,
  selected = false,
  onSelect,
  onUpscale,
  onVary,
  onDownload,
  ...props
}: GenerationCardProps & GenerationCardVariantProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)))

  return (
    <article
      data-slot="generation-card"
      aria-selected={selected || undefined}
      className={cn(
        generationCardVariants({ variant, size }),
        selected && "border-brand/60 ring-2 ring-brand/40",
        className,
      )}
      {...props}
    >
      <button
        type="button"
        aria-label={onSelect ? `Select generation: ${prompt}` : undefined}
        aria-pressed={onSelect ? selected : undefined}
        onClick={onSelect}
        className={cn(
          "relative flex aspect-[4/3] w-full min-w-0 items-center justify-center overflow-hidden outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          generationCardToneVariants({ tone }),
          !onSelect && "cursor-default",
        )}
      >
        {/* matte image area: tone wash + centered glyph + frame ticks */}
        <span aria-hidden className="absolute inset-3 rounded-xl border border-border/35 bg-muted/60" />
        <span aria-hidden className="absolute inset-3 rounded-xl bg-[radial-gradient(circle_at_30%_25%,color-mix(in_oklab,var(--foreground)_10%,transparent),transparent_55%)]" />
        <ImageSquare size={28} weight="light" aria-hidden className="relative" />
        {status === "loading" ? (
          <span className="absolute right-3 bottom-3 left-3">
            <Progress value={clamped} aria-label={`Generation progress ${clamped}%`} />
          </span>
        ) : null}
        {status === "failed" ? (
          <Badge variant="destructive" className="absolute top-3 right-3 font-dotmatrix uppercase">Failed</Badge>
        ) : null}
        {selected ? (
          <Badge className="absolute top-3 right-3 font-dotmatrix uppercase">Selected</Badge>
        ) : null}
      </button>

      <div className="flex min-w-0 flex-col gap-2 p-3">
        <p className="line-clamp-2 text-sm font-normal break-words text-foreground">{prompt}</p>
        <p className="flex flex-wrap gap-x-2 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {seed !== undefined ? <span>SEED {seed}</span> : null}
          {model ? <span>{model.toUpperCase()}</span> : null}
          {styleLabel ? <span>{styleLabel.toUpperCase()}</span> : null}
          {status === "loading" ? <span aria-live="polite">{clamped}%</span> : null}
          {imageLabel ? <span>{imageLabel.toUpperCase()}</span> : null}
        </p>
        <div className="flex items-center gap-1">
          <Button type="button" size="icon-sm" variant="ghost" aria-label="Upscale generation" onClick={onUpscale}>
            <ArrowsOutSimple size={16} weight="light" aria-hidden />
          </Button>
          <Button type="button" size="icon-sm" variant="ghost" aria-label="Vary generation" onClick={onVary}>
            <Shuffle size={16} weight="light" aria-hidden />
          </Button>
          <Button type="button" size="icon-sm" variant="ghost" aria-label="Download generation" onClick={onDownload}>
            <DownloadSimple size={16} weight="light" aria-hidden />
          </Button>
          <span className="ml-auto shrink-0 font-dotmatrix text-[0.6rem] whitespace-nowrap text-muted-foreground uppercase">
            {status === "ready" ? "Ready" : status === "loading" ? "Generating" : "Failed"}
          </span>
        </div>
      </div>
    </article>
  )
}

export { GenerationCard }
