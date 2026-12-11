import * as React from "react"
import { BuildingsIcon as Buildings, ChevronDownIcon as CaretDown } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import {
  organizationSwitcherVariants,
  type OrganizationSwitcherVariantProps,
} from "./organization-switcher.variants"
import type { OrganizationOption, OrganizationSwitcherProps } from "./organization-switcher.types"

const DEFAULT_ORGANIZATIONS: OrganizationOption[] = [
  { id: "aethlon", name: "Aethlon Labs", code: "AT-01", plan: "PRO" },
  { id: "kumi", name: "Kumi Studio", code: "KM-02", plan: "TEAM" },
  { id: "northwind", name: "Northwind", code: "NW-03", plan: "STARTER" },
]

/* Organization dropdown: trigger shows the active organization, the
   menu is a radio group with a check indicator on the active row.
   Controlled via `value`/`onValueChange` or uncontrolled via
   `defaultValue` (defaults to the first organization). */
function OrganizationSwitcher({
  organizations = DEFAULT_ORGANIZATIONS,
  value,
  defaultValue,
  onValueChange,
  label = "Switch organization",
  disabled = false,
  variant,
  size,
  id,
  className,
}: OrganizationSwitcherProps & OrganizationSwitcherVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? organizations[0]?.id)
  const currentId = value ?? internal
  const current = organizations.find((org) => org.id === currentId) ?? organizations[0]

  function select(nextId: string) {
    const next = organizations.find((org) => org.id === nextId)
    if (!next || next.id === current?.id) return
    if (value === undefined) setInternal(next.id)
    onValueChange?.(next.id, next)
  }

  if (!current) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            data-slot="organization-switcher"
            id={id}
            variant={variant === "quiet" ? "ghost" : "outline"}
            size={size === "sm" ? "sm" : "default"}
            disabled={disabled}
            aria-label={label}
            className={cn(
              organizationSwitcherVariants({ variant, size }),
              "group max-w-full focus-visible:ring-3 focus-visible:ring-ring/50",
              className,
            )}
          />
        }
      >
        <Buildings size={16} weight="light" aria-hidden className="shrink-0" />
        <span className="min-w-0 truncate">{current.name}</span>
        {current.code ? (
          <span aria-hidden className="hidden shrink-0 font-dotmatrix text-xs text-muted-foreground min-[420px]:inline">
            {current.code}
          </span>
        ) : null}
        <CaretDown
          size={16}
          weight="light"
          aria-hidden
          className="shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)] group-data-popup-open:rotate-180 motion-reduce:transition-none"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64 max-w-[calc(100vw-2rem)]">
        <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">
          ORGANIZATION
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={current.id}
          onValueChange={(next) => select(String(next))}
        >
          {organizations.map((org) => (
            <DropdownMenuRadioItem key={org.id} value={org.id}>
              <span className="min-w-0 flex-1 truncate">{org.name}</span>
              {org.plan ? (
                <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
                  {org.plan}
                </span>
              ) : null}
              {org.code ? (
                <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
                  {org.code}
                </span>
              ) : null}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { OrganizationSwitcher }
