import * as React from "react"
import { ChevronRightIcon as CaretRight } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"

export interface TreeChartNode {
  id: string
  label: string
  sublabel?: string
  value?: number
  children?: TreeChartNode[]
}

const treeChartVariants = cva("w-full", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type TreeChartVariantProps = VariantProps<typeof treeChartVariants>

export interface TreeChartProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onSelect"
> {
  /** Forest of nodes rendered as an indented, expandable tree. */
  data: TreeChartNode[]
  expandedIds?: string[]
  defaultExpandedIds?: string[]
  onExpandedChange?: (ids: string[]) => void
  selectedId?: string
  defaultSelectedId?: string
  onSelectionChange?: (id: string, node: TreeChartNode) => void
  /** Format a node's numeric value for the right-hand readout. */
  formatValue?: (value: number) => string
  "aria-label"?: string
}

function collectIdsWithChildren(nodes: TreeChartNode[]): string[] {
  const ids: string[] = []
  for (const node of nodes) {
    if (node.children?.length) {
      ids.push(node.id, ...collectIdsWithChildren(node.children))
    }
  }
  return ids
}

function TreeChart({
  data,
  expandedIds: expandedIdsProp,
  defaultExpandedIds,
  onExpandedChange,
  selectedId: selectedIdProp,
  defaultSelectedId,
  onSelectionChange,
  formatValue,
  variant,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: TreeChartProps & TreeChartVariantProps) {
  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(
    defaultExpandedIds ?? collectIdsWithChildren(data ?? []),
  )
  const [internalSelected, setInternalSelected] = React.useState(
    defaultSelectedId ?? "",
  )

  const expandedIds = expandedIdsProp ?? internalExpanded
  const selectedId = selectedIdProp ?? internalSelected

  const toggleExpanded = (id: string) => {
    const next = expandedIds.includes(id)
      ? expandedIds.filter((entry) => entry !== id)
      : [...expandedIds, id]
    if (expandedIdsProp === undefined) setInternalExpanded(next)
    onExpandedChange?.(next)
  }

  const select = (node: TreeChartNode) => {
    if (selectedIdProp === undefined) setInternalSelected(node.id)
    onSelectionChange?.(node.id, node)
  }

  if (!data || data.length === 0) {
    return (
      <div
        data-slot="tree-chart"
        className={cn(
          treeChartVariants({ variant, size }),
          "rounded-lg border border-border/35 bg-muted/40 px-4 py-6 text-center font-normal text-muted-foreground",
          className,
        )}
        {...props}
      >
        No tree data.
      </div>
    )
  }

  const renderNodes = (nodes: TreeChartNode[], depth: number): React.ReactNode => (
    <ul
      role={depth === 0 ? "tree" : undefined}
      aria-label={depth === 0 ? (ariaLabel ?? "Tree chart") : undefined}
      className="flex flex-col"
    >
      {nodes.map((node) => {
        const hasChildren = Boolean(node.children?.length)
        const expanded = expandedIds.includes(node.id)
        const selected = node.id === selectedId
        return (
          <li key={node.id}>
            <div
              className="group relative flex items-center gap-1"
              style={{ paddingLeft: `${depth * 1.5}rem` }}
            >
              {depth > 0 ? (
                <>
                  <span
                    aria-hidden
                    className="absolute top-0 bottom-0 w-px bg-border/60"
                    style={{ left: `${(depth - 1) * 1.5 + 0.75}rem` }}
                  />
                  <span
                    aria-hidden
                    className="absolute h-px w-3 bg-border/60"
                    style={{
                      left: `${(depth - 1) * 1.5 + 0.75}rem`,
                      top: "50%",
                    }}
                  />
                </>
              ) : null}
              {hasChildren ? (
                <button
                  type="button"
                  aria-label={expanded ? `Collapse ${node.label}` : `Expand ${node.label}`}
                  aria-expanded={expanded}
                  data-expand-toggle={node.id}
                  onClick={() => toggleExpanded(node.id)}
                  className="flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:size-6"
                >
                  <CaretRight
                    size={14}
                    weight="light"
                    aria-hidden
                    className={cn(
                      "transition-transform duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transform-none",
                      expanded && "rotate-90",
                    )}
                  />
                </button>
              ) : (
                <span aria-hidden className="size-11 shrink-0 sm:size-6" />
              )}
              <button
                type="button"
                role="treeitem"
                aria-selected={selected}
                aria-expanded={hasChildren ? expanded : undefined}
                aria-label={node.label}
                onClick={() => {
                  select(node)
                  if (hasChildren) toggleExpanded(node.id)
                }}
                className={cn(
                  "flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-left font-normal transition-[background-color,color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none sm:min-h-9",
                  selected
                    ? "bg-accent text-foreground active:bg-accent"
                    : "text-foreground hover:bg-accent/60 active:bg-accent",
                )}
              >
                <span className="truncate">{node.label}</span>
                {node.sublabel ? (
                  <span className="truncate text-xs text-muted-foreground">
                    {node.sublabel}
                  </span>
                ) : null}
                {hasChildren && !expanded ? (
                  <Badge variant="secondary" className="font-dotmatrix tabular-nums">
                    {node.children?.length}
                  </Badge>
                ) : null}
                {node.value !== undefined ? (
                  <span className="ml-auto shrink-0 font-dotmatrix text-xs font-normal text-muted-foreground tabular-nums">
                    {formatValue ? formatValue(node.value) : node.value.toLocaleString()}
                  </span>
                ) : null}
              </button>
            </div>
            {hasChildren ? (
              <div
                data-slot="tree-chart-branch"
                data-open={expanded || undefined}
                inert={!expanded}
                aria-hidden={!expanded}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="min-h-0 overflow-hidden">{renderNodes(node.children ?? [], depth + 1)}</div>
              </div>
            ) : null}
          </li>
        )
      })}
    </ul>
  )

  return (
    <div
      data-slot="tree-chart"
      className={cn(
        treeChartVariants({ variant, size }),
        "overflow-x-auto rounded-lg border border-border/35 bg-card/60 p-2",
        className,
      )}
      {...props}
    >
      <div className="min-w-64">{renderNodes(data, 0)}</div>
    </div>
  )
}

export { TreeChart, treeChartVariants }
