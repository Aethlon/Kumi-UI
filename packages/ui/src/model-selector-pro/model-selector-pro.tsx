import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  CheckIcon as Check,
  CpuIcon as Cpu,
  SearchIcon as MagnifyingGlass,
  XIcon as X,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Input } from "../input/input"
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../select/select"

export const modelSelectorProVariants = cva(
  "flex w-full max-w-md flex-col gap-2.5 text-sm font-normal text-foreground",
  {
    variants: {
      variant: {
        default:
          "rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)]",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-3.5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ModelSelectorProVariantProps = VariantProps<typeof modelSelectorProVariants>

export interface ModelSelectorProModel {
  value: string
  label: string
  provider?: string
  tier?: "Fast" | "Balanced" | "Frontier" | string
  contextWindow?: number
  inputPricePer1M?: number
  outputPricePer1M?: number
  latencyMs?: number
  disabled?: boolean
}

export interface ModelSelectorProProps extends React.HTMLAttributes<HTMLDivElement> {
  models: ModelSelectorProModel[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string, model: ModelSelectorProModel | undefined) => void
  placeholder?: string
  searchPlaceholder?: string
  label?: string
  disabled?: boolean
  /** Show the selected model's meta line. Defaults to true. */
  showMeta?: boolean
}

function formatContext(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`
  return String(value)
}

function formatPrice(value: number) {
  return `$${value.toFixed(2)}`
}

function ModelSelectorPro({
  models,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select model",
  searchPlaceholder = "Search models…",
  label = "Model",
  disabled = false,
  showMeta = true,
  variant,
  size,
  className,
  ...props
}: ModelSelectorProProps & ModelSelectorProVariantProps) {
  const [internalValue, setInternalValue] = React.useState<string | undefined>(defaultValue)
  const [query, setQuery] = React.useState("")
  const selectedValue = value ?? internalValue
  const selected = models.find((model) => model.value === selectedValue)

  const needle = query.trim().toLowerCase()
  const filtered = needle
    ? models.filter((model) =>
        `${model.label} ${model.provider ?? ""} ${model.tier ?? ""}`.toLowerCase().includes(needle),
      )
    : models
  const providers = Array.from(new Set(filtered.map((model) => model.provider ?? "Models")))

  function handleChange(next: unknown) {
    const nextValue = next ? String(next) : undefined
    if (value === undefined) setInternalValue(nextValue)
    if (nextValue) {
      onValueChange?.(nextValue, models.find((model) => model.value === nextValue))
    }
  }

  return (
    <div data-slot="model-selector-pro" className={cn(modelSelectorProVariants({ variant, size }), className)} {...props}>
      <p className="flex items-center gap-1.5 text-sm font-normal text-foreground">
        <Cpu size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        <span>{label}</span>
      </p>

      <div className="relative">
        <MagnifyingGlass
          size={16}
          weight="light"
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={searchPlaceholder}
          aria-label="Search models"
          disabled={disabled}
          className="pr-10 pl-9"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery("")}
            className="absolute top-1/2 right-1 grid size-8 -translate-y-1/2 place-items-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 max-sm:size-11 motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            <X size={14} weight="light" aria-hidden />
          </button>
        ) : null}
      </div>

      <Select value={selectedValue} disabled={disabled} onValueChange={handleChange}>
        <SelectTrigger className="w-full" aria-label={label}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {providers.map((provider) => (
            <SelectGroup key={provider}>
              <SelectLabel>{provider}</SelectLabel>
              {filtered
                .filter((model) => (model.provider ?? "Models") === provider)
                .map((model) => (
                  <SelectItem key={model.value} value={model.value} disabled={model.disabled}>
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="truncate">{model.label}</span>
                      {model.contextWindow !== undefined ? (
                        <span className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
                          {formatContext(model.contextWindow)}
                        </span>
                      ) : null}
                    </span>
                  </SelectItem>
                ))}
            </SelectGroup>
          ))}
          {filtered.length === 0 ? <SelectEmpty>No models match your search.</SelectEmpty> : null}
        </SelectContent>
      </Select>

      {showMeta && selected ? (
        <div
          key={selected.value}
          aria-live="polite"
          data-selected-model={selected.value}
          className="s02-list-in flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-border/35 pt-2.5 text-xs font-normal text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1 text-foreground">
            <Check size={12} weight="light" aria-hidden className="s02-check-pop text-rx-emerald" />
            {selected.label}
          </span>
          {selected.provider ? <span>{selected.provider}</span> : null}
          {selected.tier ? (
            <Badge variant="outline">
              <span className="font-dotmatrix">{selected.tier}</span>
            </Badge>
          ) : null}
          {selected.contextWindow !== undefined ? (
            <span className="font-dotmatrix tabular-nums">{formatContext(selected.contextWindow)} CTX</span>
          ) : null}
          {selected.inputPricePer1M !== undefined ? (
            <span className="font-dotmatrix tabular-nums">
              IN {formatPrice(selected.inputPricePer1M)}/1M
            </span>
          ) : null}
          {selected.outputPricePer1M !== undefined ? (
            <span className="font-dotmatrix tabular-nums">
              OUT {formatPrice(selected.outputPricePer1M)}/1M
            </span>
          ) : null}
          {selected.latencyMs !== undefined ? (
            <span className="font-dotmatrix tabular-nums">{selected.latencyMs.toLocaleString("en-US")}MS</span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { ModelSelectorPro }
