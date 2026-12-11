import * as React from "react"
import { FunnelSimpleIcon as FunnelSimple, SearchIcon as MagnifyingGlass } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import {
  semanticSearchBarVariants,
  semanticSearchChipVariants,
  type SemanticSearchBarVariantProps,
} from "./semantic-search-bar.variants"
import type { SemanticSearchBarProps } from "./semantic-search-bar.types"

function SemanticSearchBar({
  className,
  id,
  variant,
  size,
  label = "Semantic search",
  placeholder = "Search by meaning…",
  value,
  defaultValue = "",
  onValueChange,
  filters = [],
  activeFilters,
  defaultActiveFilters = [],
  onFiltersChange,
  onSearch,
  resultCount,
}: SemanticSearchBarProps & SemanticSearchBarVariantProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [internalFilters, setInternalFilters] =
    React.useState<string[]>(defaultActiveFilters)
  const [submitted, setSubmitted] = React.useState<string | null>(null)
  const [submittedFilters, setSubmittedFilters] = React.useState<string[]>([])

  const currentValue = value ?? internalValue
  const currentFilters = activeFilters ?? internalFilters

  function toggleFilter(filter: string) {
    const next = currentFilters.includes(filter)
      ? currentFilters.filter((item) => item !== filter)
      : [...currentFilters, filter]
    if (activeFilters === undefined) setInternalFilters(next)
    onFiltersChange?.(next)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = currentValue.trim()
    setSubmitted(trimmed)
    setSubmittedFilters(currentFilters)
    onSearch?.(trimmed, currentFilters)
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (value === undefined) setInternalValue(event.target.value)
    onValueChange?.(event.target.value)
  }

  const readoutParts = [
    submittedFilters.length === 1
      ? "1 filter"
      : `${submittedFilters.length} filters`,
    resultCount !== undefined ? `${resultCount} results` : null,
  ].filter(Boolean)

  return (
    <form
      id={id}
      data-slot="semantic-search-bar"
      onSubmit={handleSubmit}
      className={cn(semanticSearchBarVariants({ variant, size }), className)}
    >
      <div className="flex min-w-0 gap-2">
        <div className="relative min-w-0 flex-1">
          <MagnifyingGlass
            size={16}
            weight="light"
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label={label}
            placeholder={placeholder}
            value={currentValue}
            onChange={handleChange}
            className="w-full pl-9 pointer-coarse:min-h-11"
          />
        </div>
        <Button type="submit" className="shrink-0">
          <MagnifyingGlass size={14} weight="light" aria-hidden data-icon="inline-start" />
          Search
        </Button>
      </div>

      {filters.length > 0 ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <FunnelSimple
            size={14}
            weight="light"
            aria-hidden
            className="shrink-0 text-muted-foreground"
          />
          {filters.map((filter) => {
            const active = currentFilters.includes(filter)
            return (
              <button
                key={filter}
                type="button"
                data-slot="semantic-search-chip"
                data-filter={filter}
                aria-pressed={active}
                onClick={() => toggleFilter(filter)}
                className={semanticSearchChipVariants({ active })}
              >
                {filter}
              </button>
            )
          })}
        </div>
      ) : null}

      {submitted !== null ? (
        <p
          key={`${submitted}-${submittedFilters.join(",")}-${resultCount ?? ""}`}
          data-slot="semantic-search-readout"
          aria-live="polite"
          className="mt-3 flex min-w-0 flex-wrap items-center gap-2 animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
        >
          <Badge
            variant="secondary"
            className="shrink-0 bg-rx-sky/10 font-dotmatrix text-[0.65rem] tracking-wider text-rx-sky uppercase"
          >
            Semantic
          </Badge>
          <span className="min-w-0 truncate text-sm font-normal text-foreground">
            {submitted || "All content"}
          </span>
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {readoutParts.join(" · ")}
          </span>
        </p>
      ) : null}
    </form>
  )
}

export { SemanticSearchBar }
