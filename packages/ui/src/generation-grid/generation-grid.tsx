import { cn } from "@kumi/utils"
import { GenerationCard } from "../generation-card/generation-card"
import { generationGridVariants, type GenerationGridVariantProps } from "./generation-grid.variants"
import { DEFAULT_GENERATION_GRID_ITEMS, type GenerationGridProps } from "./generation-grid.types"

function GenerationGrid({
  className,
  variant,
  size,
  items = DEFAULT_GENERATION_GRID_ITEMS,
  loadingCount = 0,
  selectedId = null,
  onSelect,
  onUpscale,
  onVary,
  onDownload,
  emptyLabel = "No generations yet. Run a prompt to fill this grid.",
  ...props
}: GenerationGridProps & GenerationGridVariantProps) {
  const total = items.length + loadingCount

  return (
    <div data-slot="generation-grid" className={cn(generationGridVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums" aria-live="polite">
          {String(total).padStart(2, "0")} RESULTS
          {loadingCount > 0 ? ` · ${loadingCount} QUEUED` : ""}
          {selectedId ? ` · SELECTED ${selectedId.toUpperCase()}` : ""}
        </p>
      </div>

      {total === 0 ? (
        <p className="rounded-2xl border border-border/35 bg-card px-4 py-10 text-center text-sm font-normal text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <div key={`${items.map((item) => item.id).join(",")}-${loadingCount}`} className="s02-list-in grid min-w-0 grid-cols-2 gap-3 motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100 lg:grid-cols-3" aria-busy={loadingCount > 0 || undefined}>
          {items.map((item) => (
            <GenerationCard
              key={item.id}
              prompt={item.prompt}
              seed={item.seed}
              model={item.model}
              styleLabel={item.styleLabel}
              status={item.status}
              progress={item.progress}
              tone={item.tone}
              imageLabel={item.imageLabel}
              selected={selectedId === item.id}
              onSelect={onSelect ? () => onSelect(item.id) : undefined}
              onUpscale={onUpscale ? () => onUpscale(item.id) : undefined}
              onVary={onVary ? () => onVary(item.id) : undefined}
              onDownload={onDownload ? () => onDownload(item.id) : undefined}
            />
          ))}
          {Array.from({ length: loadingCount }, (_, i) => (
            <div
              key={`loading-${i}`}
              data-slot="generation-grid-placeholder"
              aria-hidden="true"
              className="flex aspect-[4/5] min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-3 motion-safe:animate-pulse"
            >
              <div className="min-h-0 flex-1 rounded-xl bg-muted/70" />
              <div className="h-3 w-3/4 rounded bg-muted" />
              <div className="h-3 w-1/2 rounded bg-muted" />
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">QUEUED</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { GenerationGrid }
