import * as React from "react"
import { ArrowRight } from "@phosphor-icons/react"

import { Button } from "../button/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../popover/popover"
import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface MegaMenuLink {
  label: string
  description?: string
  href?: string
  onClick?: (event: React.MouseEvent) => void
}

interface MegaMenuGroup {
  heading: string
  links: MegaMenuLink[]
}

interface MegaMenuPromo {
  text: string
  href?: string
  ctaLabel?: string
}

/*
 * MegaMenu — wide multi-column dropdown on a controlled Popover.
 * Hover intent: entering the wrapper opens, leaving schedules a close
 * (cancelled by entering the portalled panel), so the pointer can
 * travel from trigger to panel without it collapsing. Clicking the
 * trigger toggles as usual; Escape closes via the popover primitive.
 */
function MegaMenu({
  label = "Menu",
  groups,
  promo,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  align = "start",
  className,
}: {
  label?: string
  groups: MegaMenuGroup[]
  promo?: MegaMenuPromo
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  align?: "start" | "center" | "end"
  className?: string
}) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = openProp ?? internalOpen
  const closeTimer = React.useRef<number | null>(null)

  function setOpen(next: boolean) {
    if (openProp === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  function cancelClose() {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  function scheduleClose() {
    cancelClose()
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null
      setOpen(false)
    }, 180)
  }

  React.useEffect(() => cancelClose, [])

  function handleLinkClick(
    event: React.MouseEvent,
    link: MegaMenuLink,
  ) {
    link.onClick?.(event)
    if (!link.href) event.preventDefault()
    cancelClose()
    setOpen(false)
  }

  return (
    <div
      data-slot="mega-menu"
      className={cn("inline-flex", className)}
      onMouseEnter={() => {
        cancelClose()
        setOpen(true)
      }}
      onMouseLeave={scheduleClose}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="ghost"
              aria-label={label}
              className="gap-1.5 text-muted-foreground hover:text-foreground"
            />
          }
        >
          <span className="font-normal">{label}</span>
          <ChevronDownIcon
            className={cn(
              "size-3.5 shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)]",
              open && "rotate-180",
            )}
          />
        </PopoverTrigger>
        <PopoverContent
          align={align}
          sideOffset={8}
          onMouseEnter={() => {
            cancelClose()
            setOpen(true)
          }}
          onMouseLeave={scheduleClose}
          className="w-[42rem] max-w-[92vw] gap-0 p-2"
        >
          <div className="s02-list-in grid grid-cols-1 gap-2 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.heading} className="flex min-w-0 flex-col gap-1">
                <p className="text-micro px-3 pt-2 pb-1">{group.heading}</p>
                {group.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href ?? "#"}
                    onClick={(event) => handleLinkClick(event, link)}
                    className="group flex min-h-11 flex-col justify-center gap-0.5 rounded-lg px-3 py-2 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                  >
                    <span className="text-sm font-normal text-foreground">
                      {link.label}
                    </span>
                    {link.description ? (
                      <span className="text-xs font-normal text-muted-foreground">
                        {link.description}
                      </span>
                    ) : null}
                  </a>
                ))}
              </div>
            ))}
          </div>
          {promo ? (
            <div className="mt-2 flex items-center justify-between gap-4 rounded-lg bg-muted/50 px-3 py-2.5">
              <p className="min-w-0 truncate text-sm font-normal text-foreground">
                {promo.text}
              </p>
              <a
                href={promo.href ?? "#"}
                onClick={(event) => {
                  if (!promo.href) event.preventDefault()
                  cancelClose()
                  setOpen(false)
                }}
                className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 px-1 text-sm font-normal whitespace-nowrap text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
              >
                {promo.ctaLabel ?? "Explore"}
                <ArrowRight
                  size={14}
                  weight="light"
                  className="transition-transform duration-200 ease-[var(--ease-snappy)] group-hover:translate-x-0.5"
                />
              </a>
            </div>
          ) : null}
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { MegaMenu }
export type { MegaMenuGroup, MegaMenuLink, MegaMenuPromo }
