import * as React from "react"
import { CheckIcon as Check } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { promptGalleryVariants, promptGalleryChipVariants, type PromptGalleryVariantProps } from "./prompt-gallery.variants"
import { DEFAULT_PROMPT_GALLERY_ITEMS, type PromptGalleryItem, type PromptGalleryProps } from "./prompt-gallery.types"

function PromptGallery({
  className,
  variant,
  size,
  items = DEFAULT_PROMPT_GALLERY_ITEMS,
  value,
  defaultValue = "All",
  onValueChange,
  onUse,
  onCopy,
  emptyLabel = "No prompts in this category yet.",
  ...props
}: PromptGalleryProps & PromptGalleryVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const [copiedId, setCopiedId] = React.useState<string | null>(null)
  const copyTimer = React.useRef<ReturnType<typeof setTimeout>>(null)

  React.useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current)
    },
    [],
  )
  const active = value ?? internal
  const categories = React.useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.category)))], [items])
  const visible = active === "All" ? items : items.filter((i) => i.category === active)

  function select(category: string) {
    if (value === undefined) setInternal(category)
    onValueChange?.(category)
  }

  function copyItem(item: PromptGalleryItem) {
    try {
      void navigator.clipboard?.writeText(item.prompt)?.catch(() => undefined)
    } catch {
      /* clipboard unavailable (jsdom / permissions) — still show copied state */
    }
    setCopiedId(item.id)
    onCopy?.(item)
    if (copyTimer.current) clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopiedId((c) => (c === item.id ? null : c)), 1800)
  }

  return (
    <div data-slot="prompt-gallery" className={cn(promptGalleryVariants({ variant, size }), className)} {...props}>
      <div className="flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Prompt categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={active === category}
            className={cn(promptGalleryChipVariants({ selected: active === category }))}
            onClick={() => select(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-border/35 bg-card px-4 py-8 text-center text-sm font-normal text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <div
          key={active}
          className="s02-list-in grid min-w-0 grid-cols-1 gap-3 motion-reduce:animate-none sm:grid-cols-2"
        >
          {visible.map((item) => (
            <article
              key={item.id}
              data-slot="prompt-gallery-card"
              className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-3.5 transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/40"
            >
              <div className="flex items-start justify-between gap-2">
                <Badge variant="outline" className="font-dotmatrix uppercase">{item.category}</Badge>
                {item.uses !== undefined ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {item.uses.toLocaleString()} USES
                  </span>
                ) : null}
              </div>
              <p className="line-clamp-3 text-sm font-normal break-words text-foreground">{item.prompt}</p>
              <div className="mt-auto flex items-center gap-1.5 pt-1">
                <Button type="button" size="sm" className="flex-1" onClick={() => onUse?.(item)} aria-label={`Use prompt: ${item.prompt}`}>
                  Use prompt
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  aria-label={copiedId === item.id ? "Copied" : `Copy prompt: ${item.prompt}`}
                  onClick={() => copyItem(item)}
                >
                  {copiedId === item.id ? (
                    <Check
                      size={16}
                      weight="light"
                      aria-hidden
                      className="s02-check-pop text-rx-emerald motion-reduce:animate-none"
                    />
                  ) : null}
                  {copiedId === item.id ? "Copied" : "Copy"}
                </Button>
              </div>
              {item.author ? (
                <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">BY {item.author.toUpperCase()}</p>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export { PromptGallery }
