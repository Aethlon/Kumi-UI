import { ArrowBendDownRight, ArrowUpRight } from "@phosphor-icons/react"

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
  const level = Math.min(6, Math.max(0, Math.floor(depth)))
  const clamped = progress === undefined ? undefined : Math.min(100, Math.max(0, progress))

  return (
    <li
      data-slot="child-run-row"
      data-depth={level}
      className={cn(childRunRowVariants({ variant, size }), className)}
      style={{ marginInlineStart: `${level * 1.25}rem` }}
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
            <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{clamped}%</span>
          ) : null}
        </span>
        {task ? <span className="block truncate text-xs font-normal text-muted-foreground">{task}</span> : null}
      </span>
      {elapsed ? (
        <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums sm:inline">
          {elapsed}
        </span>
      ) : null}
      <AgentStatusPill status={status} />
      {onOpen ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`Open ${name} run`}
          onClick={onOpen}
          className="shrink-0 text-muted-foreground hover:text-foreground"
        >
          <ArrowUpRight weight="light" aria-hidden />
        </Button>
      ) : null}
    </li>
  )
}

export { ChildRunRow }
