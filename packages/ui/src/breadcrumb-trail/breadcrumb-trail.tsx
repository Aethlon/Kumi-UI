import * as React from "react"

import { MoreHorizontalIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../breadcrumb/breadcrumb"

import {
  breadcrumbTrailVariants,
  type BreadcrumbTrailVariantProps,
} from "./breadcrumb-trail.variants"
import type { BreadcrumbTrailItem, BreadcrumbTrailProps } from "./breadcrumb-trail.types"

/*
 * BreadcrumbTrail - Breadcrumb with a collapsing middle. When the trail
 * exceeds maxItems the middle crumbs move behind an ellipsis button that
 * opens a simple menu; Escape and outside clicks close it. The last crumb
 * is the current page (aria-current="page" via BreadcrumbPage).
 */

const menuLinkClasses =
  "flex w-full items-center rounded-md px-2.5 py-1.5 text-left text-sm font-normal text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

function BreadcrumbTrail({
  items,
  maxItems = 4,
  onItemClick,
  variant = "default",
  size = "md",
  className,
  "aria-label": ariaLabel = "Breadcrumb",
  ...props
}: BreadcrumbTrailProps & BreadcrumbTrailVariantProps) {
  const [open, setOpen] = React.useState(false)
  const menuRef = React.useRef<HTMLSpanElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)

  const limit = Math.max(3, maxItems)
  const collapsed = items.length > limit
  const tailCount = Math.max(limit - 2, 1)
  const visibleTail = collapsed ? items.slice(items.length - tailCount) : items.slice(1)
  const hidden = collapsed ? items.slice(1, items.length - tailCount) : []

  React.useEffect(() => {
    if (!open) return
    function onPointerDown(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", onPointerDown)
    return () => document.removeEventListener("mousedown", onPointerDown)
  }, [open])

  function closeAndRefocus() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  function handleActivate(item: BreadcrumbTrailItem, index: number) {
    onItemClick?.(item, index)
  }

  function renderCrumb(item: BreadcrumbTrailItem, index: number, isLast: boolean) {
    if (isLast) {
      return (
        <BreadcrumbPage data-slot="breadcrumb-trail-page">{item.label}</BreadcrumbPage>
      )
    }
    if (item.href) {
      return (
        <BreadcrumbLink
          href={item.href}
          data-slot="breadcrumb-trail-link"
          onClick={() => handleActivate(item, index)}
        >
          {item.label}
        </BreadcrumbLink>
      )
    }
    return (
      <button
        type="button"
        data-slot="breadcrumb-trail-link"
        className={cn(
          "font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
          size === "sm" && "text-xs",
        )}
        onClick={() => handleActivate(item, index)}
      >
        {item.label}
      </button>
    )
  }

  const first = items[0]
  const tailStartIndex = items.length - visibleTail.length

  return (
    <div
      data-slot="breadcrumb-trail"
      className={cn(breadcrumbTrailVariants({ variant, size }), className)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation()
          closeAndRefocus()
        }
      }}
    >
      <Breadcrumb aria-label={ariaLabel} {...props}>
        <BreadcrumbList>
          {first ? (
            <>
              <BreadcrumbItem>{renderCrumb(first, 0, items.length === 1)}</BreadcrumbItem>
              {items.length > 1 ? <BreadcrumbSeparator /> : null}
            </>
          ) : null}

          {collapsed ? (
            <>
              <BreadcrumbItem>
                <span ref={menuRef} className="relative inline-flex">
                  <button
                    ref={triggerRef}
                    type="button"
                    data-slot="breadcrumb-trail-ellipsis"
                    aria-haspopup="menu"
                    aria-expanded={open}
                    aria-label="Show hidden breadcrumb items"
                    className="inline-flex size-5 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-4"
                    onClick={() => setOpen((value) => !value)}
                  >
                    <MoreHorizontalIcon aria-hidden />
                  </button>
                  {open ? (
                    <span
                      role="menu"
                      aria-label="Hidden breadcrumb items"
                      data-slot="breadcrumb-trail-menu"
                      className="absolute left-0 top-full z-10 mt-1 flex min-w-44 flex-col gap-0.5 rounded-lg border border-border/35 bg-popover p-1 shadow-[var(--shadow-modal)]"
                    >
                      {hidden.map((item, hiddenIndex) => {
                        const index = hiddenIndex + 1
                        return item.href ? (
                          <a
                            key={item.label + String(index)}
                            role="menuitem"
                            href={item.href}
                            className={menuLinkClasses}
                            onClick={() => {
                              handleActivate(item, index)
                              setOpen(false)
                            }}
                          >
                            {item.label}
                          </a>
                        ) : (
                          <button
                            key={item.label + String(index)}
                            type="button"
                            role="menuitem"
                            className={menuLinkClasses}
                            onClick={() => {
                              handleActivate(item, index)
                              setOpen(false)
                            }}
                          >
                            {item.label}
                          </button>
                        )
                      })}
                    </span>
                  ) : null}
                </span>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          ) : null}

          {visibleTail.map((item, tailIndex) => {
            const index = tailStartIndex + tailIndex
            const isLast = index === items.length - 1
            return (
              <React.Fragment key={item.label + String(index)}>
                <BreadcrumbItem>{renderCrumb(item, index, isLast)}</BreadcrumbItem>
                {!isLast ? <BreadcrumbSeparator /> : null}
              </React.Fragment>
            )
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  )
}

export { BreadcrumbTrail }
