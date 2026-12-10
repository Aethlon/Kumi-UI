import * as React from "react"

import { Button } from "../button/button"
import { Label } from "../label/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../popover/popover"
import { Separator } from "../separator/separator"
import { Switch } from "../switch/switch"
import { CheckIcon, ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface ModelPickerModel {
  id: string
  label: string
  provider: string
  quality: number
  speed: number
  price: string
  ttft?: string
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.min(1, Math.max(0, value))
}

function SegmentedMeter({
  label,
  value,
  active,
}: {
  label: string
  value: number
  active: boolean
}) {
  const clamped = clamp01(value)
  const filled = Math.round(clamped * 5)
  return (
    <span className="grid min-w-0 gap-1" data-active={active || undefined}>
      <span className="flex items-center justify-between gap-2">
        <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {label}
        </span>
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {Math.round(clamped * 100)}
        </span>
      </span>
      <span aria-hidden="true" className="flex gap-1">
        {Array.from({ length: 5 }, (_, index) => (
          <span
            key={index}
            data-filled={active && index < filled ? "true" : undefined}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              active && index < filled ? "bg-brand" : "bg-muted",
            )}
            style={{ transitionDelay: `${index * 30}ms` }}
          />
        ))}
      </span>
    </span>
  )
}

function ModelPicker({
  models,
  value,
  defaultValue,
  onChange,
  extendedThinking,
  defaultExtendedThinking = false,
  onExtendedThinkingChange,
  placeholder = "Select model",
  className,
}: {
  models: ModelPickerModel[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  extendedThinking?: boolean
  defaultExtendedThinking?: boolean
  onExtendedThinkingChange?: (value: boolean) => void
  placeholder?: string
  className?: string
}) {
  const switchId = `${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}-extended`
  const [open, setOpen] = React.useState(false)
  const [internal, setInternal] = React.useState(
    defaultValue ?? models[0]?.id ?? "",
  )
  const [internalExtended, setInternalExtended] = React.useState(
    defaultExtendedThinking,
  )
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)

  const selectedId = value ?? internal
  const selected = models.find((model) => model.id === selectedId)
  const hoveredModel = models.find((model) => model.id === hoveredId)
  const extended = extendedThinking ?? internalExtended

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (!nextOpen) setHoveredId(null)
  }

  function select(model: ModelPickerModel) {
    if (value === undefined) setInternal(model.id)
    onChange?.(model.id)
    setHoveredId(null)
    setOpen(false)
  }

  function setExtended(checked: boolean) {
    if (extendedThinking === undefined) setInternalExtended(checked)
    onExtendedThinkingChange?.(checked)
  }

  return (
    <div data-slot="model-picker" className={cn("inline-flex", className)}>
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger
          render={
            <Button
              variant="secondary"
              className="w-full justify-between gap-2 max-sm:min-h-11"
              aria-label="Select model"
            />
          }
        >
          <span className="truncate">{selected?.label ?? placeholder}</span>
          <ChevronDownIcon
            className={cn(
              "shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-80 max-w-[calc(100vw-2rem)] p-1.5"
        >
          <div className="flex items-center justify-between px-2.5 pt-1.5 pb-1">
            <span className="text-micro">Model</span>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
              {models.length} AVAILABLE
            </span>
          </div>

          <div className="grid gap-0.5" aria-label="Models">
            {models.map((model) => {
              const active = selected?.id === model.id
              const rowHovered = hoveredId === model.id
              return (
                <button
                  key={model.id}
                  type="button"
                  aria-pressed={active}
                  data-selected={active || undefined}
                  aria-label={`${model.label}, ${model.provider}, quality ${Math.round(clamp01(model.quality) * 100)}, speed ${Math.round(clamp01(model.speed) * 100)}, ${model.price}`}
                  onClick={() => select(model)}
                  onMouseEnter={() => setHoveredId(model.id)}
                  onMouseLeave={() =>
                    setHoveredId((current) =>
                      current === model.id ? null : current,
                    )
                  }
                  onFocus={() => setHoveredId(model.id)}
                  onBlur={() =>
                    setHoveredId((current) =>
                      current === model.id ? null : current,
                    )
                  }
                  className={cn(
                    "w-full rounded-lg px-2.5 py-2 text-left outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50",
                    active
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className="flex min-w-0 flex-1 items-baseline gap-2">
                      <span className="truncate text-sm font-normal text-foreground">
                        {model.label}
                      </span>
                      <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">
                        {model.provider}
                      </span>
                    </span>
                    <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                      {model.price}
                    </span>
                    <span className="flex size-4 shrink-0 items-center justify-center">
                      {active ? (
                        <CheckIcon className="s02-check-pop size-4 text-brand" />
                      ) : null}
                    </span>
                  </span>
                  <span className="mt-1.5 grid grid-cols-2 gap-3">
                    <SegmentedMeter
                      label="Quality"
                      value={model.quality}
                      active={rowHovered}
                    />
                    <SegmentedMeter
                      label="Speed"
                      value={model.speed}
                      active={rowHovered}
                    />
                  </span>
                </button>
              )
            })}
            {models.length === 0 ? (
              <p className="px-2.5 py-2 text-sm font-normal text-muted-foreground">
                No models available.
              </p>
            ) : null}
          </div>

          <Separator className="my-1.5" />
          <div className="flex items-center justify-between gap-3 px-2.5 py-1.5">
            <Label
              htmlFor={switchId}
              className="font-sans text-sm font-normal tracking-normal normal-case text-foreground"
            >
              Extended thinking
            </Label>
            <span className="flex items-center gap-3">
              {hoveredModel?.ttft ? (
                <span
                  key={hoveredModel.id}
                  className="s02-pop-in font-dotmatrix text-xs text-muted-foreground tabular-nums"
                >
                  ~{hoveredModel.ttft} · {hoveredModel.price}
                </span>
              ) : null}
              <Switch
                id={switchId}
                checked={extended}
                onCheckedChange={(checked) => setExtended(checked === true)}
                aria-label="Extended thinking"
              />
            </span>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { ModelPicker }
export type { ModelPickerModel }
