import { useId, useMemo, useState } from "react"

import { CheckIcon, SearchIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { templateGalleryCardVariants, templateGalleryVariants, type TemplateGalleryVariantProps } from "./template-gallery.variants"
import type { TemplateGalleryProps, TemplateGalleryTemplate } from "./template-gallery.types"

const ALL_CATEGORY = "All"

function TemplateGallery({
  templates,
  categories: categoriesProp,
  selectedId: selectedIdProp,
  defaultSelectedId,
  onSelectedIdChange,
  onTemplateSelect,
  query: queryProp,
  defaultQuery = "",
  onQueryChange,
  category: categoryProp,
  defaultCategory = ALL_CATEGORY,
  onCategoryChange,
  searchPlaceholder = "Search templates",
  searchLabel = "Search templates",
  emptyTitle = "No templates match",
  emptyDescription = "Try a different search term or category.",
  clearFiltersLabel = "Clear filters",
  variant,
  className,
  ...props
}: TemplateGalleryProps & TemplateGalleryVariantProps) {
  const searchId = useId().replace(/:/g, "")
  const [innerSelectedId, setInnerSelectedId] = useState<string | undefined>(defaultSelectedId)
  const [innerQuery, setInnerQuery] = useState(defaultQuery)
  const [innerCategory, setInnerCategory] = useState(defaultCategory)

  const selectedId = selectedIdProp ?? innerSelectedId
  const query = queryProp ?? innerQuery
  const category = categoryProp ?? innerCategory

  const categoryList = useMemo(() => {
    const derived = categoriesProp ?? [...new Set(templates.map((template) => template.category))]
    return [ALL_CATEGORY, ...derived.filter((item) => item !== ALL_CATEGORY)]
  }, [categoriesProp, templates])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return templates.filter((template) => {
      const matchesCategory = category === ALL_CATEGORY || template.category === category
      const matchesTitle = needle === "" || template.title.toLowerCase().includes(needle)
      return matchesCategory && matchesTitle
    })
  }, [category, query, templates])

  const hasActiveFilters = query.trim() !== "" || category !== ALL_CATEGORY

  function setQuery(next: string) {
    if (queryProp === undefined) setInnerQuery(next)
    onQueryChange?.(next)
  }

  function setCategory(next: string) {
    if (categoryProp === undefined) setInnerCategory(next)
    onCategoryChange?.(next)
  }

  function selectTemplate(template: TemplateGalleryTemplate) {
    if (selectedIdProp === undefined) setInnerSelectedId(template.id)
    onSelectedIdChange?.(template.id)
    onTemplateSelect?.(template)
  }

  function clearFilters() {
    setQuery("")
    setCategory(ALL_CATEGORY)
  }

  return (
    <div data-slot="template-gallery" className={cn(templateGalleryVariants({ variant }), className)} {...props}>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id={searchId}
            type="search"
            aria-label={searchLabel}
            placeholder={searchPlaceholder}
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            className="min-h-11 pr-11 pl-9 [&::-webkit-search-cancel-button]:hidden"
          />
          {query !== "" ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-1.5 min-h-11 min-w-11 -translate-y-1/2 text-muted-foreground"
            >
              <XIcon aria-hidden="true" />
            </Button>
          ) : null}
        </div>
        <span aria-live="polite" className="shrink-0">
          <Badge variant="outline" className="font-dotmatrix tabular-nums">
            {filtered.length} / {templates.length}
          </Badge>
        </span>
      </div>

      {categoryList.length > 1 ? (
        <div role="group" aria-label="Template categories" className="flex flex-wrap gap-1.5">
          {categoryList.map((item) => {
            const active = item === category
            return (
              <Button
                key={item}
                type="button"
                size="sm"
                variant={active ? "default" : "ghost"}
                aria-pressed={active}
                data-selected={active || undefined}
                onClick={() => setCategory(item)}
                className={cn(!active && "border border-border/35 text-muted-foreground")}
              >
                {item}
              </Button>
            )
          })}
        </div>
      ) : null}

      {filtered.length > 0 ? (
        <div
          data-slot="template-gallery-grid"
          role="group"
          aria-label="Templates"
          className="s02-list-in grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((template) => {
            const selected = template.id === selectedId
            return (
              <button
                key={template.id}
                type="button"
                data-slot="template-gallery-card"
                data-selected={selected || undefined}
                aria-pressed={selected}
                onClick={() => selectTemplate(template)}
                className={templateGalleryCardVariants({ selected })}
              >
                <span className="flex min-w-0 items-center justify-between gap-2">
                  <Badge variant={selected ? "default" : "outline"} className="max-w-full font-dotmatrix tracking-wide uppercase">
                    <span className="truncate">{template.category}</span>
                  </Badge>
                  {selected ? (
                    <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-brand" />
                  ) : template.badgeLabel ? (
                    <Badge variant="secondary" className="shrink-0 font-normal">
                      {template.badgeLabel}
                    </Badge>
                  ) : null}
                </span>
                <span className="line-clamp-2 text-sm font-normal text-foreground">{template.title}</span>
                {template.description ? (
                  <span className="line-clamp-2 text-xs font-normal text-muted-foreground">{template.description}</span>
                ) : null}
                {template.meta ? (
                  <span className="mt-auto font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground tabular-nums uppercase">
                    {template.meta}
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
      ) : (
        <div
          data-slot="template-gallery-empty"
          role="status"
          className="s02-overlay-in flex flex-col items-center gap-2 rounded-lg border border-dashed border-border/35 bg-muted/40 px-4 py-10 text-center"
        >
          <SearchIcon aria-hidden="true" size={20} className="text-muted-foreground" />
          <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
          <p className="max-w-xs text-xs font-normal text-muted-foreground">{emptyDescription}</p>
          {hasActiveFilters ? (
            <Button type="button" variant="outline" size="sm" onClick={clearFilters} className="mt-1">
              <XIcon data-icon="inline-start" aria-hidden="true" />
              {clearFiltersLabel}
            </Button>
          ) : null}
        </div>
      )}
    </div>
  )
}

export { TemplateGallery }
