import * as React from "react"
import {
  ArrowsOutSimpleIcon as ArrowsOutSimple,
  ChevronDownIcon as CaretDown,
  CheckIcon as Check,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover"
import { Progress } from "../progress/progress"
import { Spinner } from "../spinner/spinner"
import { upscaleButtonVariants, type UpscaleButtonVariantProps } from "./upscale-button.variants"
import type { UpscaleButtonProps, UpscaleScale } from "./upscale-button.types"

function UpscaleButton({
  className,
  variant,
  size,
  sourceSize = 1024,
  loading,
  disabled = false,
  onUpscale,
  label = "Upscale",
  ...props
}: UpscaleButtonProps & UpscaleButtonVariantProps) {
  const [open, setOpen] = React.useState(false)
  const [internalLoading, setInternalLoading] = React.useState(false)
  const [progress, setProgress] = React.useState(0)
  const [doneScale, setDoneScale] = React.useState<UpscaleScale | null>(null)
  const timer = React.useRef<number | null>(null)
  const resetTimer = React.useRef<number | null>(null)
  const isLoading = loading ?? internalLoading

  React.useEffect(
    () => () => {
      if (timer.current !== null) window.clearInterval(timer.current)
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current)
    },
    [],
  )

  function start(scale: UpscaleScale) {
    setOpen(false)
    onUpscale?.(scale)
    if (loading !== undefined) return
    setDoneScale(null)
    setProgress(0)
    setInternalLoading(true)
    timer.current = window.setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 25)
        if (next >= 100) {
          if (timer.current !== null) window.clearInterval(timer.current)
          timer.current = null
          setInternalLoading(false)
          setDoneScale(scale)
          resetTimer.current = window.setTimeout(() => setDoneScale(null), 2400)
        }
        return next
      })
    }, 180)
  }

  return (
    <div data-slot="upscale-button" className={cn(upscaleButtonVariants({ variant, size }), className)} {...props}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button type="button" disabled={disabled || isLoading} aria-busy={isLoading || undefined} className="min-h-11 sm:min-h-9">
              {isLoading ? <Spinner aria-hidden /> : doneScale ? <Check size={16} weight="light" aria-hidden className="text-rx-emerald" /> : <ArrowsOutSimple size={16} weight="light" aria-hidden />}
              {isLoading ? "Upscaling…" : doneScale ? `Upscaled ${doneScale}×` : label}
              {!isLoading && !doneScale ? <CaretDown size={16} weight="light" aria-hidden data-icon="inline-end" /> : null}
            </Button>
          }
        />
        <PopoverContent align="start" className="w-56 max-w-[calc(100vw-1.5rem)]">
          <p className="text-sm font-normal text-foreground">Upscale factor</p>
          <p className="text-xs font-normal text-muted-foreground">Larger output, longer wait. 4× suits print.</p>
          <div className="flex flex-col gap-1 pt-1">
            {([2, 4] as UpscaleScale[]).map((scale) => (
              <button
                key={scale}
                type="button"
                onClick={() => start(scale)}
                className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg border border-border/35 bg-card px-2.5 py-2 text-left transition-[border-color,background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
              >
                <span className="text-sm font-normal text-foreground">{scale}× upscale</span>
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                  {sourceSize} → {sourceSize * scale} PX
                </span>
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
      {isLoading ? (
        <Progress value={progress} aria-label={`Upscale progress ${progress}%`} className="s02-overlay-in" />
      ) : null}
      <p aria-live="polite" className="min-h-4 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
        {isLoading ? `WORKING ${progress}%` : doneScale ? `DONE · ${sourceSize * doneScale} PX OUTPUT` : `${sourceSize} PX SOURCE`}
      </p>
    </div>
  )
}

export { UpscaleButton }
