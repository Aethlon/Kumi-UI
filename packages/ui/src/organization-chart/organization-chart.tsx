import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

export type OrgChartTone =
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "orange"
  | "brand"
  | "neutral"

export interface OrgChartNode {
  id: string
  name: string
  role?: string
  meta?: string
  tone?: OrgChartTone
  children?: OrgChartNode[]
}

const organizationChartVariants = cva("w-full", {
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

export type OrganizationChartVariantProps = VariantProps<
  typeof organizationChartVariants
>

const toneAvatar: Record<OrgChartTone, string> = {
  sky: "border-rx-sky/30 bg-rx-sky/15 text-rx-sky",
  emerald: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
  amber: "border-rx-amber/30 bg-rx-amber/15 text-rx-amber",
  rose: "border-rx-rose/30 bg-rx-rose/15 text-rx-rose",
  violet: "border-rx-violet/30 bg-rx-violet/15 text-rx-violet",
  cyan: "border-rx-cyan/30 bg-rx-cyan/15 text-rx-cyan",
  orange: "border-rx-orange/30 bg-rx-orange/15 text-rx-orange",
  brand: "border-brand/30 bg-brand/15 text-brand",
  neutral: "border-border/35 bg-muted text-muted-foreground",
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function countNodes(node: OrgChartNode): number {
  return 1 + (node.children ?? []).reduce((sum, child) => sum + countNodes(child), 0)
}

function findNode(node: OrgChartNode, id: string): OrgChartNode | null {
  if (node.id === id) return node
  for (const child of node.children ?? []) {
    const found = findNode(child, id)
    if (found) return found
  }
  return null
}

export interface OrganizationChartProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onSelect"
> {
  /** Root of the hierarchy. */
  root: OrgChartNode
  selectedId?: string
  defaultSelectedId?: string
  onSelectionChange?: (id: string, node: OrgChartNode) => void
  /** Hide the selected-person readout line under the chart. */
  hideReadout?: boolean
  "aria-label"?: string
}

function OrganizationChart({
  root,
  selectedId: selectedIdProp,
  defaultSelectedId,
  onSelectionChange,
  hideReadout = false,
  variant,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: OrganizationChartProps & OrganizationChartVariantProps) {
  const [internalId, setInternalId] = React.useState(
    defaultSelectedId ?? root?.id ?? "",
  )
  const selectedId = selectedIdProp ?? internalId
  const selectedNode = root ? findNode(root, selectedId) : null

  if (!root || !root.name) {
    return (
      <div
        data-slot="organization-chart"
        className={cn(
          organizationChartVariants({ variant, size }),
          "rounded-lg border border-border/35 bg-muted/40 px-4 py-6 text-center text-sm font-normal text-muted-foreground",
          className,
        )}
        {...props}
      >
        No organization data.
      </div>
    )
  }

  const select = (node: OrgChartNode) => {
    if (selectedIdProp === undefined) setInternalId(node.id)
    onSelectionChange?.(node.id, node)
  }

  const renderNode = (node: OrgChartNode): React.ReactNode => {
    const isSelected = node.id === selectedId
    const tone = node.tone ?? "neutral"
    return (
      <button
        key={node.id}
        type="button"
        aria-pressed={isSelected}
        data-selected={isSelected || undefined}
        aria-label={`${node.name}${node.role ? `, ${node.role}` : ""}`}
        onClick={() => select(node)}
        className={cn(
          "flex min-h-11 flex-col items-center gap-1.5 rounded-lg border bg-card px-3 py-2.5 text-center transition-[border-color,background-color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-safe:hover:-translate-y-px motion-reduce:transition-none motion-reduce:active:scale-100",
          size === "sm" ? "min-w-28 max-w-36 px-2 py-2" : "min-w-36 max-w-48",
          isSelected
            ? "border-brand bg-accent/60"
            : "border-border/35 hover:border-border hover:bg-accent/40",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "flex size-8 items-center justify-center rounded-full border font-dotmatrix text-xs font-normal",
            toneAvatar[tone],
          )}
        >
          {initials(node.name)}
        </span>
        <span className="leading-tight font-normal text-foreground">
          {node.name}
        </span>
        {node.role ? (
          <span className="leading-tight text-muted-foreground">
            {node.role}
          </span>
        ) : null}
        {node.meta ? (
          <span className="font-dotmatrix text-xs font-normal text-muted-foreground tabular-nums">
            {node.meta}
          </span>
        ) : null}
      </button>
    )
  }

  const renderLevel = (node: OrgChartNode): React.ReactNode => (
    <div key={node.id} className="flex flex-col items-center">
      {renderNode(node)}
      {node.children && node.children.length > 0 ? (
        <>
          <span aria-hidden className="h-5 w-px bg-border" />
          <div className="relative flex items-start justify-center">
            {node.children.length > 1 ? (
              <span
                aria-hidden
                className="absolute top-0 h-px bg-border"
                style={{
                  left: `${50 / node.children.length}%`,
                  right: `${50 / node.children.length}%`,
                }}
              />
            ) : null}
            {node.children.map((child) => (
              <div
                key={child.id}
                className="relative flex flex-1 flex-col items-center px-2 pt-5"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-1/2 h-5 w-px -translate-x-1/2 bg-border"
                />
                {renderLevel(child)}
              </div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  )

  return (
    <div
      data-slot="organization-chart"
      role="group"
      aria-label={
        ariaLabel ??
        `${root.name} organization chart, ${countNodes(root)} people`
      }
      className={cn(organizationChartVariants({ variant, size }), className)}
      {...props}
    >
      <div className="overflow-x-auto overscroll-x-contain pb-1">
        <div className="mx-auto w-max min-w-full px-2 py-2">
          {renderLevel(root)}
        </div>
      </div>
      {hideReadout ? null : (
        <p
          key={selectedNode?.id ?? "none"}
          aria-live="polite"
          className="s02-pop-in mt-2 text-center text-xs font-normal text-muted-foreground"
        >
          {selectedNode ? (
            <>
              <span className="text-foreground">{selectedNode.name}</span>
              {selectedNode.role ? ` · ${selectedNode.role}` : ""}
              {selectedNode.meta ? ` · ${selectedNode.meta}` : ""}
            </>
          ) : (
            "Select a person to see details."
          )}
        </p>
      )}
    </div>
  )
}

export { OrganizationChart, organizationChartVariants }
