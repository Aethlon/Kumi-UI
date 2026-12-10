import { cn } from "@kumi/utils"

import { KbdRow } from "../kbd-row/kbd-row"

import { kbdGroupVariants, type KbdGroupVariantProps } from "./kbd-group.variants"
import type { KbdGroupProps } from "./kbd-group.types"

function KbdGroup({
  title,
  meta,
  items,
  separator,
  variant,
  size,
  className,
  children,
  ...props
}: KbdGroupProps & KbdGroupVariantProps) {
  return (
    <div
      data-slot="kbd-group"
      role="group"
      aria-label={typeof title === "string" ? title : undefined}
      className={cn(kbdGroupVariants({ variant, size }), className)}
      {...props}
    >
      {title || meta ? (
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          {title ? (
            <span data-slot="kbd-group-title" className="text-sm font-semibold text-foreground">
              {title}
            </span>
          ) : (
            <span />
          )}
          {meta ? (
            <span
              data-slot="kbd-group-meta"
              className="shrink-0 font-dotmatrix text-xs text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              {meta}
            </span>
          ) : null}
        </div>
      ) : null}
      <div data-slot="kbd-group-list" className="s02-list-in flex min-w-0 flex-col gap-2">
        {items && items.length > 0
          ? items.map((item, index) => (
              <KbdRow
                key={index}
                label={item.label}
                keys={[...item.keys]}
                separator={item.separator ?? separator}
                variant="quiet"
                className="w-full justify-between border-transparent bg-transparent px-0 py-0"
              />
            ))
          : children}
      </div>
    </div>
  )
}

export { KbdGroup }
