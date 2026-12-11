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
 * opens a small menu; Escape and outside clicks close it, arrow keys move
 * through it, and it stages in/out with the menu motion tiers. The last
 * crumb is the current page (aria-current="page" via BreadcrumbPage).
 */

const menuLinkClasses =
  "flex min-h-8 w-full items-center rounded-md px-2.5 py-1.5 text-left text-sm font-normal text-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] pointer-coarse:min-h-11 hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent motion-reduce:transition-none"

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
  const [mounted, setMounted] = React.useState(false)
  const menuRef = React.useRef<HTMLSpanElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const closeTimerRef = React.useRef<number | undefined>(undefined)

  const limit = Math.max(3, maxItems)
  const collapsed = items.length > limit
  const tailCount = Math.max(limit - 2, 1)
  const visibleTail = collapsed ? items.slice(items.length - tailCount) : items.slice(1)
  const hidden = collapsed ? items.slice(1, items.length - tailCount) : []

  const openMenu = React.useCallback(() => {
    window.clearTimeout(closeTimerRef.current)
    setMounted(true)
    setOpen(true)
  }, [])

  const closeMenu = React.useCallback(() => {
    setOpen(false)
    window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => setMounted(false), 160)
  }, [])

  React.useEffect(() => () => window.clearTimeout(closeTimerRef.current), [])

  React.useEffect(() => {
    if (!open) return
    function onPointerDown(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu()
      }
    }
    document.addEventListener("mousedown", onPointerDown)
    return () => document.removeEventListener("mousedown", onPointerDown)
  }, [open, closeMenu])

  function closeAndRefocus() {
    closeMenu()
    triggerRef.current?.focus()
  }

  function handleActivate(item: BreadcrumbTrailItem, index: number) {
    onItemClick?.(item, index)
  }

  function handleMenuKeyDown(event: React.KeyboardEvent) {
    if (
      event.key !== "ArrowDown" &&
      event.key !== "ArrowUp" &&
      event.key !== "Home" &&
      event.key !== "End"
    ) {
      return
    }
    const menuItems = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
    )
    if (menuItems.length === 0) return
    event.preventDefault()
    const currentIndex = menuItems.indexOf(document.activeElement as HTMLElement)
    let nextIndex: number
    if (event.key === "Home") nextIndex = 0
    else if (event.key === "End") nextIndex = menuItems.length - 1
    else if (event.key === "ArrowDown")
      nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % menuItems.length
    else
      nextIndex =
        currentIndex <= 0 ? menuItems.length - 1 : currentIndex - 1
    menuItems[nextIndex]?.focus()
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
          "-mx-1 inline-flex min-h-6 min-w-6 items-center justify-center rounded-md px-1 font-normal text-muted-foreground outline-none transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] pointer-coarse:min-h-11 pointer-coarse:min-w-11 hover:bg-accent/60 hover:text-foreground hover:underline hover:underline-offset-3 focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent active:text-foreground motion-reduce:transition-none",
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
                    className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] pointer-coarse:min-h-11 pointer-coarse:min-w-11 hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.95] active:bg-accent motion-reduce:transition-none [&_svg]:size-4"
                    onClick={() => (open ? closeMenu() : openMenu())}
                  >
                    <MoreHorizontalIcon aria-hidden />
                  </button>
                  {mounted ? (
                    <span
                      role="menu"
                      aria-label="Hidden breadcrumb items"
                      data-slot="breadcrumb-trail-menu"
                      data-open={open || undefined}
                      data-closed={open ? undefined : true}
                      onKeyDown={handleMenuKeyDown}
                      className="absolute top-full left-0 z-10 mt-1 flex max-w-[calc(100vw-1.5rem)] min-w-44 flex-col gap-0.5 overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-popover p-1 shadow-[var(--shadow-modal)] origin-top-left data-open:s02-menu-in data-closed:s02-menu-out"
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
                              closeMenu()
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
                              closeMenu()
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
