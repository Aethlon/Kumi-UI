import * as React from "react"
import { CheckIcon as Check, ImageSquareIcon as ImageSquare } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { variantGridVariants, type VariantGridVariantProps } from "./variant-grid.variants"
import {
  DEFAULT_VARIANT_SEEDS,
  DEFAULT_VARIANT_STYLES,
  variantCellId,
  type VariantGridProps,
} from "./variant-grid.types"

const CELL_TONES = ["bg-rx-sky/20 text-rx-sky", "bg-rx-emerald/20 text-rx-emerald", "bg-rx-violet/20 text-rx-violet", "bg-rx-amber/20 text-rx-amber", "bg-rx-cyan/20 text-rx-cyan", "bg-rx-rose/20 text-rx-rose"] as const

function VariantGrid({
  className,
  variant,
  size,
  seeds = DEFAULT_VARIANT_SEEDS,
  styles = DEFAULT_VARIANT_STYLES,
  prompt,
  selectedId,
  defaultSelectedId = null,
  onSelect,
  ...props
}: VariantGridProps & VariantGridVariantProps) {
  const [internal, setInternal] = React.useState<string | null>(defaultSelectedId)
  const active = selectedId ?? internal
  const template = `3.5rem repeat(${Math.max(1, styles.length)}, minmax(0,1fr))`

  function choose(seed: number | string, style: string) {
    const id = variantCellId(seed, style)
    if (selectedId === undefined) setInternal(id)
    onSelect?.({ seed, style, id })
  }

  return (
    <div data-slot="variant-grid" className={cn(variantGridVariants({ variant, size }), className)} {...props}>
      {prompt ? <p className="line-clamp-1 text-sm font-normal break-words text-foreground">{prompt}</p> : null}
      <div role="radiogroup" aria-label="Generation variants by seed and style" className="flex min-w-0 flex-col gap-1.5">
        <div className="grid items-end gap-1.5" style={{ gridTemplateColumns: template }} aria-hidden="true">
          <span className="font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">Seed \\ Style</span>
          {styles.map((style) => (
            <span key={style} className="min-w-0 truncate text-center font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
              {style}
            </span>
          ))}
        </div>
        {seeds.map((seed, rowIndex) => (
          <div key={String(seed)} className="grid items-center gap-1.5" style={{ gridTemplateColumns: template }}>
            <span className="min-w-0 truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{seed}</span>
            {styles.map((style, colIndex) => {
              const id = variantCellId(seed, style)
              const selected = active === id
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={`Seed ${seed}, style ${style}`}
                  onClick={() => choose(seed, style)}
                  className={cn(
                    "relative flex aspect-square min-h-11 min-w-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border outline-none transition-[border-color,box-shadow,transform,background-color] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none",
                    CELL_TONES[colIndex % CELL_TONES.length],
                    selected ? "border-brand ring-2 ring-brand/50" : "border-border/35 hover:border-border",
                  )}
                >
                  <span aria-hidden className="absolute inset-1.5 overflow-hidden rounded-md border border-border/25 bg-muted/50">
                    <svg viewBox="0 0 80 80" className="size-full opacity-80">
                      <circle cx={24 + colIndex * 14} cy={22 + rowIndex * 10} r={10 + colIndex * 2} fill="currentColor" fillOpacity="0.24" />
                      <path
                        d={`M0 ${58 - rowIndex * 4} Q36 ${38 + colIndex * 4} 80 ${50 + rowIndex * 3} L80 80 L0 80 Z`}
                        fill="currentColor"
                        fillOpacity="0.2"
                      />
                    </svg>
                  </span>
                  <ImageSquare size={15} weight="light" aria-hidden className="relative opacity-70" />
                  {selected ? (
                    <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-brand text-brand-foreground">
                      <Check size={12} weight="light" aria-hidden />
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>
        ))}
      </div>
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
        {active ? `SELECTED ${active.replace("::", " · ").toUpperCase()}` : "NO VARIANT SELECTED"}
      </p>
    </div>
  )
}

export { VariantGrid }
