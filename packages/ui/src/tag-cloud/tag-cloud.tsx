import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"

export interface TagCloudTag {
  id: string
  label: string
  count?: number
  href?: string
}

const tagCloudVariants = cva("w-full", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type TagCloudVariantProps = VariantProps<typeof tagCloudVariants>

export interface TagCloudProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue"
> {
  tags: TagCloudTag[]
  selectedId?: string
  defaultSelectedId?: string
  onTagSelect?: (tag: TagCloudTag) => void
  /** Build an href per tag when the tag itself carries none. */
  hrefForTag?: (tag: TagCloudTag) => string
  "aria-label"?: string
}

function TagCloud({
  tags,
  selectedId: selectedIdProp,
  defaultSelectedId,
  onTagSelect,
  hrefForTag,
  variant,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: TagCloudProps & TagCloudVariantProps) {
  const [internalId, setInternalId] = React.useState(defaultSelectedId ?? "")
  const selectedId = selectedIdProp ?? internalId

  if (!tags || tags.length === 0) {
    return (
      <div
        data-slot="tag-cloud"
        className={cn(
          tagCloudVariants({ variant, size }),
          "rounded-lg border border-border/35 bg-muted/40 px-4 py-6 text-center font-normal text-muted-foreground",
          className,
        )}
        {...props}
      >
        No tags yet.
      </div>
    )
  }

  const counts = tags.map((tag) => tag.count ?? 0)
  const max = Math.max(...counts, 1)

  const select = (tag: TagCloudTag) => {
    if (selectedIdProp === undefined) setInternalId(tag.id)
    onTagSelect?.(tag)
  }

  const sizeClass = (tag: TagCloudTag) => {
    if (size === "sm") return "text-xs"
    const ratio = (tag.count ?? 0) / max
    if (size === "lg") return ratio > 0.6 ? "text-lg" : ratio > 0.3 ? "text-base" : "text-sm"
    return ratio > 0.6 ? "text-base" : ratio > 0.3 ? "text-sm" : "text-xs"
  }

  return (
    <div
      data-slot="tag-cloud"
      className={cn(tagCloudVariants({ variant, size }), className)}
      {...props}
    >
      <ul
        aria-label={ariaLabel ?? `Tag cloud, ${tags.length} tags`}
        className="flex flex-wrap items-center gap-2"
      >
        {tags.map((tag) => {
          const href = tag.href ?? hrefForTag?.(tag)
          const selected = tag.id === selectedId
          const label = `${tag.label}${tag.count !== undefined ? `, ${tag.count} items` : ""}`
          const badgeVariant = selected ? "default" : variant === "quiet" ? "outline" : "secondary"
          const inner = (
            <>
              <span className={sizeClass(tag)}>{tag.label}</span>
              {tag.count !== undefined ? (
                <span className="font-dotmatrix text-xs font-normal tabular-nums opacity-70">
                  {tag.count}
                </span>
              ) : null}
            </>
          )
          return (
            <li key={tag.id} className="flex">
              {href ? (
                <Badge
                  variant={badgeVariant}
                  aria-label={label}
                  aria-current={selected || undefined}
                  data-tag={tag.id}
                  data-selected={selected || undefined}
                  onClick={() => select(tag)}
                  render={<a href={href} />}
                  className={cn(
                    "h-auto min-h-11 px-2.5 py-1 transition-[background-color,color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-safe:hover:-translate-y-px sm:min-h-8",
                    selected && "bg-brand text-brand-foreground",
                  )}
                >
                  {inner}
                </Badge>
              ) : (
                <Badge
                  variant={badgeVariant}
                  aria-label={label}
                  aria-pressed={selected}
                  data-tag={tag.id}
                  onClick={() => select(tag)}
                  render={<button type="button" />}
                  className={cn(
                    "h-auto min-h-11 cursor-pointer px-2.5 py-1 transition-[background-color,color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-safe:hover:-translate-y-px sm:min-h-8",
                    selected && "bg-brand text-brand-foreground",
                  )}
                >
                  {inner}
                </Badge>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { TagCloud, tagCloudVariants }
