import { PushPinIcon as PushPin } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { chartAnnotationsVariants, type ChartAnnotationsVariantProps } from "./chart-annotations.variants"
import type { ChartAnnotation, ChartAnnotationTone, ChartAnnotationsProps } from "./chart-annotations.types"

const TONE_DOT: Record<ChartAnnotationTone, string> = {
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  violet: "bg-rx-violet",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
  brand: "bg-brand",
  muted: "bg-muted-foreground/50",
}

const clamp = (value: number) => Math.min(100, Math.max(0, value))

function ChartAnnotations({
  annotations,
  selectedId,
  onSelect,
  layout = "both",
  emptyTitle = "No annotations",
  emptyDescription = "Markers you add will appear along the track and in the list.",
  className,
  variant,
  size,
  children,
  ...props
}: ChartAnnotationsProps & ChartAnnotationsVariantProps) {
  const resolved = annotations ?? []
  const interactive = Boolean(onSelect)
  const showOverlay = layout === "overlay" || layout === "both"
  const showList = layout === "list" || layout === "both"

  const renderMarker = (annotation: ChartAnnotation, index: number) => {
    const selected = selectedId === annotation.id
    const above = index % 2 === 0
    const marker = (
      <>
        <span
          className={cn(
            "absolute left-1/2 max-w-28 -translate-x-1/2 truncate rounded-md border border-border/35 bg-card px-1.5 py-0.5 text-[0.65rem] font-normal whitespace-nowrap text-foreground shadow-[var(--shadow-surface)]",
            above ? "bottom-full mb-1.5" : "top-full mt-1.5",
          )}
        >
          {annotation.label}
        </span>
        <span
          className={cn(
            "grid size-7 place-items-center rounded-full border border-border/35 bg-card font-dotmatrix text-[0.65rem] text-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            interactive && "group-hover:scale-105 group-focus-visible:scale-105",
            selected && "border-brand bg-accent ring-2 ring-brand/50",
          )}
        >
          {index + 1}
        </span>
        <span aria-hidden="true" className={cn("mt-0.5 size-1.5 rounded-full", TONE_DOT[annotation.tone ?? "muted"])} />
      </>
    )
    const markerClass = "group absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
    if (interactive) {
      return (
        <button
          key={annotation.id}
          type="button"
          data-slot="chart-annotations-marker"
          data-selected={selected || undefined}
          aria-label={`Annotation ${index + 1}: ${annotation.label}`}
          aria-pressed={selected}
          onClick={() => onSelect?.(annotation.id, annotation)}
          style={{ left: `${clamp(annotation.position)}%` }}
          className={cn(
            markerClass,
            "min-h-11 min-w-11 justify-center rounded-full focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none",
          )}
        >
          {marker}
        </button>
      )
    }
    return (
      <span
        key={annotation.id}
        data-slot="chart-annotations-marker"
        role="img"
        aria-label={`Annotation ${index + 1}: ${annotation.label}`}
        style={{ left: `${clamp(annotation.position)}%` }}
        className={markerClass}
      >
        {marker}
      </span>
    )
  }

  const renderRow = (annotation: ChartAnnotation, index: number) => {
    const selected = selectedId === annotation.id
    const body = (
      <>
        <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", TONE_DOT[annotation.tone ?? "muted"])} />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-sm font-normal text-foreground">
            <span className="mr-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
            {annotation.label}
          </span>
          {annotation.description ? (
            <span className="truncate text-xs font-normal text-muted-foreground">{annotation.description}</span>
          ) : null}
        </span>
        <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {annotation.meta ?? `X ${Math.round(clamp(annotation.position))}`}
        </span>
      </>
    )
    const rowClass = cn(
      "flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
      interactive &&
        "cursor-pointer hover:bg-accent/70 focus-visible:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:bg-accent",
      selected && "bg-accent",
    )
    if (interactive) {
      return (
        <li key={annotation.id}>
          <button
            type="button"
            data-slot="chart-annotations-row"
            data-selected={selected || undefined}
            aria-pressed={selected}
            aria-label={`Annotation ${index + 1}: ${annotation.label}`}
            onClick={() => onSelect?.(annotation.id, annotation)}
            className={rowClass}
          >
            {body}
          </button>
        </li>
      )
    }
    return (
      <li key={annotation.id}>
        <div data-slot="chart-annotations-row" className={rowClass}>
          {body}
        </div>
      </li>
    )
  }

  return (
    <div data-slot="chart-annotations" className={cn(chartAnnotationsVariants({ variant, size }), className)} {...props}>
      {resolved.length === 0 ? (
        children ?? (
          <div className="flex flex-col items-center gap-1.5 px-4 py-6 text-center">
            <PushPin size={26} weight="light" aria-hidden="true" className="text-muted-foreground" />
            <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
            <p className="max-w-64 text-xs font-normal text-muted-foreground">{emptyDescription}</p>
          </div>
        )
      ) : (
        <div className="flex flex-col gap-4">
          {showOverlay ? (
            <div data-slot="chart-annotations-track" className="relative mx-4 h-16" role="group" aria-label="Annotation track">
              <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
              {resolved.map(renderMarker)}
            </div>
          ) : null}
          {showList ? (
            <ul className="s02-list-in divide-y divide-border/35">{resolved.map(renderRow)}</ul>
          ) : null}
        </div>
      )}
    </div>
  )
}

export { ChartAnnotations }
