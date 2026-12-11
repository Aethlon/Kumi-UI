import * as React from "react"
import { ChevronDownIcon as CaretDown, FunnelIcon as Funnel } from "@kumi/icons"

import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import { Chip } from "../chip/chip"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../popover/popover"
import { cn } from "@kumi/utils"

interface FilterMenuOption {
  value: string
  label: string
  count?: number
}

interface FilterMenuGroup {
  id: string
  label: string
  options: FilterMenuOption[]
}

function FilterMenu({
  groups,
  value,
  defaultValue = [],
  onChange,
  label = "Filter",
  className,
}: {
  groups: FilterMenuGroup[]
  value?: string[]
  defaultValue?: string[]
  onChange?: (value: string[]) => void
  label?: string
  className?: string
}) {
  const [internal, setInternal] = React.useState<string[]>(defaultValue)
  const [open, setOpen] = React.useState(false)
  const [closedGroupIds, setClosedGroupIds] = React.useState<string[]>([])
  const selected = value ?? internal

  const optionByValue = React.useMemo(() => {
    const map = new Map<string, FilterMenuOption>()
    for (const group of groups) {
      for (const option of group.options) map.set(option.value, option)
    }
    return map
  }, [groups])

  function commit(next: string[]) {
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }

  function toggle(optionValue: string, checked: boolean) {
    const next = checked
      ? Array.from(new Set([...selected, optionValue]))
      : selected.filter((v) => v !== optionValue)
    commit(next)
  }

  function toggleGroup(groupId: string) {
    setClosedGroupIds((current) =>
      current.includes(groupId)
        ? current.filter((id) => id !== groupId)
        : [...current, groupId],
    )
  }

  return (
    <div data-slot="filter-menu" className={cn("flex flex-col items-start gap-2", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={<Button variant="secondary" aria-label={`${label} filters`} />}
        >
          <Funnel size={16} weight="light" aria-hidden />
          {label}
          {selected.length > 0 ? (
            <span
              key={selected.length}
              data-slot="filter-menu-count"
              data-count={selected.length}
              aria-label={`${selected.length} active`}
              className="s02-pop-in ml-0.5 inline-flex items-center rounded-full bg-brand/10 px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-brand tabular-nums"
              style={{ animationDuration: "250ms" }}
            >
              {selected.length}
            </span>
          ) : null}
        </PopoverTrigger>
        <PopoverContent className="w-72 p-0" align="start">
          <div className="flex max-h-80 flex-col overflow-y-auto p-2">
            {groups.map((group) => {
              const expanded = !closedGroupIds.includes(group.id)
              const groupSelected = group.options.filter((option) =>
                selected.includes(option.value),
              ).length
              return (
                <div key={group.id} data-slot="filter-menu-group" className="py-1">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => toggleGroup(group.id)}
                    className="flex min-h-11 w-full touch-manipulation items-center gap-1.5 rounded-md px-2 py-1.5 outline-none transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/60 active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <span className="text-sm font-normal text-foreground">{group.label}</span>
                    {groupSelected > 0 ? (
                      <span className="font-dotmatrix text-[0.65rem] text-brand tabular-nums">
                        {groupSelected}
                      </span>
                    ) : null}
                    <CaretDown
                      size={14}
                      weight="light"
                      aria-hidden
                      className={cn(
                        "ml-auto shrink-0 text-muted-foreground transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                        expanded ? "rotate-0" : "-rotate-90",
                      )}
                    />
                  </button>
                  <div
                    data-slot="filter-menu-group-options"
                    data-expanded={expanded || undefined}
                    aria-hidden={!expanded || undefined}
                    inert={!expanded || undefined}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      expanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="flex min-h-0 flex-col overflow-hidden pt-0.5">
                      {group.options.map((option) => {
                        const checked = selected.includes(option.value)
                        return (
                          <label
                            key={option.value}
                            onClick={(event) => {
                              if (
                                (event.target as HTMLElement).closest(
                                  '[data-slot="checkbox"]',
                                )
                              )
                                return
                              event.preventDefault()
                              toggle(option.value, !checked)
                            }}
                            className="flex min-h-11 cursor-pointer touch-manipulation items-center gap-2.5 rounded-md px-2 py-1.5 outline-none transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/60 active:scale-[0.98] focus-within:bg-muted/60"
                          >
                            <Checkbox
                              checked={checked}
                              onCheckedChange={(nextChecked) =>
                                toggle(option.value, nextChecked === true)
                              }
                              aria-label={option.label}
                            />
                            <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                              {option.label}
                            </span>
                            {option.count !== undefined ? (
                              <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                                {option.count}
                              </span>
                            ) : null}
                          </label>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex items-center justify-between px-3 py-2">
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              <span
                key={selected.length}
                data-slot="filter-menu-active-count"
                className="s02-pop-in inline-block tabular-nums"
                style={{ animationDuration: "250ms" }}
              >
                {selected.length}
              </span>{" "}
              ACTIVE
            </span>
            <Button
              variant="ghost"
              size="xs"
              className="min-h-11 touch-manipulation duration-[120ms] active:scale-[0.98] sm:min-h-9"
              disabled={selected.length === 0}
              onClick={() => commit([])}
            >
              Clear all
            </Button>
          </div>
        </PopoverContent>
      </Popover>

      {selected.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Applied filters">
          {selected.map((optionValue) => {
            const option = optionByValue.get(optionValue)
            return (
              <Chip
                key={optionValue}
                variant="secondary"
                className="s02-pop-in"
                style={{ animationDuration: "200ms" }}
                onRemove={() => toggle(optionValue, false)}
                removeLabel={`Remove filter ${option?.label ?? optionValue}`}
              >
                {option?.label ?? optionValue}
              </Chip>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

export { FilterMenu }
export type { FilterMenuGroup, FilterMenuOption }
