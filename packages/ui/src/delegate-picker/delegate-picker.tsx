import * as React from "react"
import { CheckIcon as Check, SearchIcon as MagnifyingGlass, RobotIcon as Robot } from "@kumi/icons"

import { AgentMark, AgentStatusPill, AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Input } from "../input/input"
import { cn } from "@kumi/utils"

import type { DelegatePickerProps } from "./delegate-picker.types"
import { delegatePickerVariants, type DelegatePickerVariantProps } from "./delegate-picker.variants"

function DelegatePicker({
  agents,
  value,
  defaultValue,
  label = "Delegate to",
  searchPlaceholder = "Search agents…",
  emptyLabel = "No agents match your search.",
  onChange,
  className,
  variant,
  size,
  ...props
}: DelegatePickerProps & DelegatePickerVariantProps) {
  const [internalValue, setInternalValue] = React.useState<string | undefined>(
    () => defaultValue ?? agents.find((agent) => agent.available !== false)?.id ?? agents[0]?.id,
  )
  const [query, setQuery] = React.useState("")
  const current = value ?? internalValue

  const filtered = React.useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return agents
    return agents.filter((agent) =>
      `${agent.name} ${agent.role} ${agent.description ?? ""}`.toLowerCase().includes(needle),
    )
  }, [agents, query])

  return (
    <section
      data-slot="delegate-picker"
      aria-label={label}
      className={cn(delegatePickerVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<Robot size={16} weight="light" className="text-foreground" aria-hidden />}
        title={label}
        subtitle={
          filtered.length > 0 ? (
            <span aria-live="polite">
              <span
                key={filtered.length}
                className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
              >
                {filtered.length}
              </span>{" "}
              available to delegate
            </span>
          ) : undefined
        }
      />

      <div className="relative">
        <MagnifyingGlass
          size={16}
          weight="light"
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)]"
        />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={searchPlaceholder}
          aria-label="Search agents"
          className="min-h-11 pl-9 sm:min-h-9"
        />
      </div>

      {filtered.length === 0 ? (
        <p
          role="status"
          className="rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
        >
          {emptyLabel}
        </p>
      ) : (
        <ul
          role="radiogroup"
          aria-label={label}
          className="s02-list-in flex max-h-72 flex-col gap-1 overflow-y-auto overscroll-contain pr-0.5"
        >
          {filtered.map((agent) => {
            const selected = agent.id === current
            const unavailable = agent.available === false
            return (
              <li key={agent.id}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={unavailable}
                  onClick={() => {
                    setInternalValue(agent.id)
                    onChange?.(agent)
                  }}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-[background-color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:translate-x-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none",
                    selected ? "bg-muted/80 shadow-[var(--shadow-surface)]" : "hover:bg-muted/45 hover:translate-x-0.5",
                  )}
                >
                  <AgentMark name={agent.name} size="sm" active={agent.status === "running"} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className="truncate text-sm font-normal text-foreground">{agent.name}</span>
                      <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                        {agent.role}
                      </span>
                    </span>
                    {agent.description ? (
                      <span className="block truncate text-xs font-normal text-muted-foreground">{agent.description}</span>
                    ) : null}
                  </span>
                  {agent.status ? <AgentStatusPill status={agent.status} /> : null}
                  {unavailable ? (
                    <Badge variant="outline" className="font-dotmatrix text-[0.65rem]">
                      Busy
                    </Badge>
                  ) : null}
                  {selected ? (
                    <Check size={16} weight="light" className="s02-check-pop shrink-0 text-rx-emerald" aria-label="Selected" />
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export { DelegatePicker }
