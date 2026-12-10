import * as React from "react"
import { ArrowBendDownRight, TreeStructure } from "@phosphor-icons/react"

import { AgentMark, AgentStatusPill, AgentSurfaceHeader } from "../agent-ui"
import { cn } from "@kumi/utils"

import type { DelegationChainProps } from "./delegation-chain.types"
import { delegationChainVariants, type DelegationChainVariantProps } from "./delegation-chain.variants"

function DelegationChain({
  chain,
  title = "Delegation chain",
  subtitle,
  activeId,
  onSelect,
  className,
  variant,
  size,
  ...props
}: DelegationChainProps & DelegationChainVariantProps) {
  const [internalActive, setInternalActive] = React.useState<string | undefined>(chain[0]?.id)
  const active = activeId ?? internalActive
  const activeNode = chain.find((node) => node.id === active) ?? chain[0]

  return (
    <section
      data-slot="delegation-chain"
      aria-label={title}
      className={cn(delegationChainVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<TreeStructure size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle ?? (chain.length > 0 ? `${chain.length} levels · parent to leaf` : undefined)}
        right={<AgentStatusPill status={activeNode?.status ?? "idle"} label={activeNode ? undefined : "No chain"} />}
      />

      {chain.length === 0 ? (
        <p className="rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground">
          No delegation yet. Spawn a subagent to start a chain.
        </p>
      ) : (
        <ol className="flex flex-col">
          {chain.map((node, index) => {
            const selected = node.id === active
            const last = index === chain.length - 1
            return (
              <li key={node.id} className="relative flex flex-col">
                {!last ? (
                  <span aria-hidden className="absolute top-11 bottom-0 left-[1.65rem] w-px bg-border/50" />
                ) : null}
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setInternalActive(node.id)
                    onSelect?.(node, index)
                  }}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    selected ? "bg-muted/80 shadow-[var(--shadow-surface)]" : "hover:bg-muted/45 hover:translate-x-0.5",
                  )}
                >
                  <AgentMark name={node.agent} size="sm" active={node.status === "running"} />
                  <span className="min-w-0 flex-1">
                    <span className="flex min-w-0 items-baseline gap-2">
                      <span className="truncate font-dotmatrix text-xs text-foreground">{node.agent}</span>
                      {node.runId ? (
                        <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">#{node.runId}</span>
                      ) : null}
                    </span>
                    <span className="block truncate text-xs font-normal text-muted-foreground">{node.task}</span>
                  </span>
                  {node.elapsed ? (
                    <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums sm:inline">
                      {node.elapsed}
                    </span>
                  ) : null}
                  <AgentStatusPill status={node.status} />
                </button>
                {!last ? (
                  <span aria-hidden className="flex items-center gap-1.5 py-0.5 pl-9 font-dotmatrix text-[0.6rem] tracking-wide text-muted-foreground uppercase">
                    <ArrowBendDownRight size={12} weight="light" /> delegates to
                  </span>
                ) : null}
              </li>
            )
          })}
        </ol>
      )}

      {activeNode ? (
        <p aria-live="polite" className="rounded-lg bg-muted/35 px-3 py-2.5 text-sm font-normal text-foreground">
          <span className="font-dotmatrix text-xs">{activeNode.agent}</span>
          {" — "}
          {activeNode.task}
          {activeNode.runId ? (
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground"> · RUN #{activeNode.runId}</span>
          ) : null}
        </p>
      ) : null}
    </section>
  )
}

export { DelegationChain }
