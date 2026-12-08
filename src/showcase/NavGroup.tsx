import { useState } from "react"
import type { ReactNode } from "react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar"
import { ChevronDownIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

/*
 * NavGroup — sidebar sub-group with a STATIC header. The label itself is
 * never interactive; a small chevron button on the right is the only
 * collapse affordance (accessible: aria-label + focus ring).
 * The chevron rotates on an eased tween — no springs.
 */
function NavGroup({
  label,
  defaultOpen = true,
  count,
  className,
  children,
}: {
  label: string
  defaultOpen?: boolean
  count?: number
  className?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <Collapsible open={open} onOpenChange={setOpen} className={cn(className)}>
      <SidebarGroup>
        <div className="flex h-8 items-center gap-1 pr-2 group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel className="flex-1 truncate">
            {label}
          </SidebarGroupLabel>
          {count != null ? (
            <span className="font-dotmatrix text-[10px] text-muted-foreground/60">
              {String(count).padStart(2, "0")}
            </span>
          ) : null}
          <CollapsibleTrigger
            aria-label={open ? `Collapse ${label}` : `Expand ${label}`}
            className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-hidden transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&>svg]:size-3.5 [&>svg]:shrink-0"
          >
            <ChevronDownIcon
              className={cn(
                "transition-transform duration-200 ease-[var(--ease-snappy)]",
                open && "rotate-180"
              )}
            />
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent>{children}</CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  )
}

export { NavGroup }
