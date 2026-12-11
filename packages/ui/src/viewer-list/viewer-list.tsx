import { EyeIcon as Eye } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import {
  viewerListFallbackVariants,
  viewerListRowVariants,
  viewerListVariants,
  type ViewerListRowVariantProps,
  type ViewerListVariantProps,
} from "./viewer-list.variants"
import type { Viewer, ViewerListProps } from "./viewer-list.types"

function initialsFor(viewer: Viewer): string {
  if (viewer.initials) return viewer.initials
  return viewer.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function ViewerList({
  viewers,
  title = "Seen by",
  total,
  emptyLabel = "No views yet",
  max,
  variant,
  size,
  className,
  children,
  ...props
}: ViewerListProps & ViewerListVariantProps) {
  const all = viewers ?? []
  const limit =
    typeof max === "number" && max > 0 ? Math.floor(max) : undefined
  const visible = limit !== undefined ? all.slice(0, limit) : all
  const totalCount = total ?? all.length
  const hidden = Math.max(0, totalCount - visible.length)
  const avatarSize = size === "sm" ? "sm" : "default"

  return (
    <div
      data-slot="viewer-list"
      aria-label={title}
      className={cn(viewerListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-1.5">
        <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-sm font-normal text-foreground">
          <Eye size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </span>
        <span key={totalCount} data-slot="viewer-list-count" className="s02-pop-in font-dotmatrix shrink-0 text-xs text-muted-foreground">
          {totalCount}
        </span>
      </div>
      {children ??
        (visible.length > 0 ? (
          <ul className="s02-list-in flex flex-col" aria-label={title}>
            {visible.map((viewer) => (
              <li
                key={viewer.name}
                data-slot="viewer-list-item"
                className={viewerListRowVariants({ size: size as ViewerListRowVariantProps["size"] })}
              >
                <Avatar size={avatarSize} className="shrink-0">
                  {viewer.src ? <AvatarImage src={viewer.src} alt={viewer.name} /> : null}
                  <AvatarFallback
                    aria-label={viewer.name}
                    className={viewerListFallbackVariants({ tone: viewer.tone ?? "neutral" })}
                  >
                    {initialsFor(viewer)}
                  </AvatarFallback>
                </Avatar>
                <span className="min-w-0 flex-1 truncate font-normal text-foreground">
                  {viewer.name}
                </span>
                {viewer.viewedAt ? (
                  <span className="font-dotmatrix shrink-0 text-xs text-muted-foreground">
                    {viewer.viewedAt}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p data-slot="viewer-list-empty" className="px-2 py-2 text-muted-foreground">
            {emptyLabel}
          </p>
        ))}
      {hidden > 0 ? (
        <p key={hidden} data-slot="viewer-list-more" className="s02-pop-in font-dotmatrix px-2 pt-1 text-xs text-muted-foreground">
          +{hidden} MORE
        </p>
      ) : null}
    </div>
  )
}

export { ViewerList }
