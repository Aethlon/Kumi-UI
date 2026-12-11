import { ArrowUpRightIcon as ArrowUpRight, LinkSimpleIcon as LinkSimple } from "@kumi/icons"

import { AgentMark, AgentStatusPill } from "../agent-ui"
import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import type { ParentRunLinkProps } from "./parent-run-link.types"
import { parentRunLinkVariants, type ParentRunLinkVariantProps } from "./parent-run-link.variants"

function ParentRunLink({
  parentName,
  parentRunId,
  parentStatus,
  href,
  relationLabel = "Spawned by",
  task,
  elapsed,
  onOpen,
  className,
  variant,
  size,
  ...props
}: ParentRunLinkProps & ParentRunLinkVariantProps) {
  const classes = cn(parentRunLinkVariants({ variant, size }), className)
  const label = `${relationLabel} ${parentName}${parentRunId ? `, run ${parentRunId}` : ""}`

  const body = (
    <>
      <LinkSimple size={14} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
      <AgentMark name={parentName} size="sm" active={parentStatus === "running"} />
      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
          {relationLabel}
        </span>
        <span className="block truncate text-sm font-normal text-foreground">
          {parentName}
          {task ? <span className="text-muted-foreground"> · {task}</span> : null}
        </span>
      </span>
      {parentRunId ? (
        <Badge variant="outline" className="hidden shrink-0 font-dotmatrix text-[0.65rem] sm:inline-flex">
          #{parentRunId}
        </Badge>
      ) : null}
      {elapsed ? (
        <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums sm:inline">
          {elapsed}
        </span>
      ) : null}
      {parentStatus ? (
        <AgentStatusPill
          status={parentStatus}
          className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        />
      ) : null}
      <ArrowUpRight
        size={14}
        weight="light"
        className="shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
        aria-hidden
      />
    </>
  )

  if (href) {
    return (
      <a data-slot="parent-run-link" href={href} aria-label={label} className={classes} {...props}>
        {body}
      </a>
    )
  }

  return (
    <button type="button" data-slot="parent-run-link" aria-label={label} onClick={onOpen} className={classes}>
      {body}
    </button>
  )
}

export { ParentRunLink }
