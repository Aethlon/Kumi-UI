import { SearchIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Kbd } from "../kbd/kbd"
import { searchTriggerVariants, type SearchTriggerVariantProps } from "./search-trigger.variants"
import type { SearchTriggerProps } from "./search-trigger.types"

function SearchTrigger({
  placeholder = "Search",
  shortcut,
  meta,
  onOpen,
  onClick,
  className,
  variant,
  size,
  type = "button",
  ...props
}: SearchTriggerProps & SearchTriggerVariantProps) {
  return (
    <button
      type={type}
      data-slot="search-trigger"
      aria-label={placeholder}
      className={cn(searchTriggerVariants({ variant, size }), className)}
      onClick={(event) => {
        onClick?.(event)
        onOpen?.()
      }}
      {...props}
    >
      <SearchIcon className="shrink-0 text-muted-foreground" />
      <span className="min-w-0 flex-1 truncate text-left text-muted-foreground">{placeholder}</span>
      {meta ? <Badge variant="secondary">{meta}</Badge> : null}
      {shortcut === null ? null : (shortcut ?? <Kbd>/</Kbd>)}
    </button>
  )
}

export { SearchTrigger }
