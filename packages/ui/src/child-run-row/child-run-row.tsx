import * as React from "react"
import {
  ArrowBendDownRightIcon as ArrowBendDownRight,
  ArrowUpRightIcon as ArrowUpRight,
} from "@kumi/icons"

import { AgentMark, AgentStatusPill } from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import type { ChildRunRowProps } from "./child-run-row.types"
import { childRunRowVariants, type ChildRunRowVariantProps } from "./child-run-row.variants"

function ChildRunRow({
  name,
  task,
  status,
  depth = 1,
  runId,
  elapsed,
  progress,
  onOpen,
  className,
  variant,
  size,
  ...props
}: ChildRunRowProps & ChildRunRowVariantProps) {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const level = Math.min(6, Math.max(0, Math.floor(depth)))
  const clamped = progress === undefined ? undefined : Math.min(100, Math.max(0, progress))

  return (
    <li
      data-slot="child-run-row"
      data-depth={level}
      data-status={status}
      style={{
        marginInlineStart: `${level * 1.25}rem`,
        animationDelay: `${Math.min(level * 40, 240)}ms`,
      }}
      className={cn(childRunRowVariants({ variant, size }), "s02-reveal", className)}
      {...props}
    >
      <span aria-hidden className="flex shrink-0 items-center gap-1 text-muted-foreground">
        {level > 0 ? <ArrowBendDownRight size={14} weight="light" /> : null}
      </span>
      <AgentMark name={name} size="sm" active={status === "running"} />
      <span className="min-w-0 flex-1">
        <span className="flex min-w-0 items-baseline gap-2">
          <span className="truncate font-dotmatrix text-xs text-foreground">{name}</span>
          {runId ? (
            <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">#{runId}</span>
          ) : null}
          {clamped !== undefined ? (
            <span
              key={clamped}
              className="s02-reveal shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
            >
              {clamped}%
            </span>
          ) : null}
        </span>
        {task ? <span className="block truncate text-xs font-normal text-muted-foreground">{task}</span> : null}
        {clamped !== undefined ? (
          <span
            aria-hidden
            data-slot="child-run-progress"
            data-ready={mounted ? "true" : "false"}
            className="mt-1 block h-0.5 w-full max-w-28 overflow-hidden rounded-full bg-muted"
          >
            <span
              className="block h-full rounded-full bg-rx-sky transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{ width: `${mounted ? clamped : 0}%` }}
            />
          </span>
        ) : null}
      </span>
      {elapsed ? (
        <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums sm:inline">
          {elapsed}
        </span>
      ) : null}
      <AgentStatusPill
        status={status}
        className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
      />
      {onOpen ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`Open ${name} run`}
          onClick={onOpen}
          className="size-11 shrink-0 text-muted-foreground hover:text-foreground sm:size-7"
        >
          <ArrowUpRight weight="light" aria-hidden />
        </Button>
      ) : null}
    </li>
  )
}

export { ChildRunRow }
