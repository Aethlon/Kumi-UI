import * as React from "react"

import { cn } from "@kumi/utils"

import { tabBarVariants, type TabBarVariantProps } from "./tab-bar.variants"
import type { TabBarItem, TabBarProps } from "./tab-bar.types"

/*
 * TabBar - mobile bottom icon bar. Items are anchors when they carry an
 * href and real buttons otherwise; the active item carries
 * aria-current="page" either way. Controlled via `value`, or uncontrolled
 * with internal state seeded from `defaultValue`.
 */

const itemBase =
  "relative inline-flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-lg font-normal outline-none pointer-coarse:min-h-11 transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-[var(--ease-snappy)]"

function TabBar({
  items,
  value,
  defaultValue,
  onValueChange,
  variant,
  size = "md",
  className,
  "aria-label": ariaLabel = "Primary",
  ...props
}: TabBarProps & TabBarVariantProps) {
  const [internal, setInternal] = React.useState<string>(
    defaultValue ?? items.find((item) => !item.disabled)?.id ?? items[0]?.id ?? "",
  )
  const current = value ?? internal

  function select(item: TabBarItem) {
    if (item.disabled) return
    if (value === undefined) setInternal(item.id)
    onValueChange?.(item.id)
  }

  const itemSize =
    size === "sm"
      ? "px-1.5 py-1 text-xs [&_svg]:size-4"
      : size === "lg"
        ? "px-3 py-2 text-sm [&_svg]:size-6"
        : "px-2 py-1.5 text-sm [&_svg]:size-5"

  return (
    <nav
      data-slot="tab-bar"
      aria-label={ariaLabel}
      className={cn(tabBarVariants({ variant, size }), className)}
      {...props}
    >
      {items.map((item) => {
        const active = item.id === current
        const classes = cn(
          itemBase,
          itemSize,
          active
            ? "bg-muted text-foreground before:absolute before:inset-x-3 before:top-0 before:h-0.5 before:rounded-full before:bg-brand before:content-['']"
            : "text-muted-foreground hover:bg-accent/60 hover:text-foreground focus-visible:bg-accent/60 focus-visible:text-foreground active:bg-accent active:text-foreground",
          item.disabled && "pointer-events-none opacity-50",
        )
        const content = (
          <>
            {item.icon ? (
              <span aria-hidden className="inline-flex shrink-0">
                {item.icon}
              </span>
            ) : null}
            <span className="inline-flex max-w-full items-center">
              <span className="truncate leading-tight">{item.label}</span>
              {item.badge !== undefined && item.badge !== null ? (
                <span className="ml-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 font-dotmatrix text-[0.6rem] leading-none text-primary-foreground tabular-nums">
                  {item.badge}
                </span>
              ) : null}
            </span>
          </>
        )

        if (item.href) {
          return (
            <a
              key={item.id}
              href={item.href}
              data-slot="tab-bar-item"
              data-active={active || undefined}
              aria-current={active ? "page" : undefined}
              aria-disabled={item.disabled || undefined}
              tabIndex={item.disabled ? -1 : undefined}
              className={classes}
              onClick={(event) => {
                if (item.disabled) {
                  event.preventDefault()
                  return
                }
                select(item)
              }}
            >
              {content}
            </a>
          )
        }

        return (
          <button
            key={item.id}
            type="button"
            data-slot="tab-bar-item"
            data-active={active || undefined}
            aria-current={active ? "page" : undefined}
            disabled={item.disabled}
            className={classes}
            onClick={() => select(item)}
          >
            {content}
          </button>
        )
      })}
    </nav>
  )
}

export { TabBar }
