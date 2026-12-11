import * as React from "react"
import {
  ChevronDownIcon as CaretDown,
  FolderOpenIcon as FolderOpen,
  UserPlusIcon as UserPlus,
} from "@kumi/icons"

import { AgentSurfaceHeader, AgentTelemetryStrip } from "../agent-ui"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import type { WorkspacePanelMember, WorkspacePanelProps } from "./workspace-panel.types"
import { workspacePanelVariants, type WorkspacePanelVariantProps } from "./workspace-panel.variants"

const MAX_VISIBLE_MEMBERS = 5
const COUNT_TWEEN_MS = 320

function initialsOf(name: string, provided?: string): string {
  if (provided) return provided
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "?"
  )
}

/**
 * Eases a metric from its previous value to the next one (320ms, ease-out).
 * The first render, SSR and reduced motion all show the real value, never a
 * placeholder, so content is never gated behind the tween.
 */
function useAnimatedNumber(value: number, duration = COUNT_TWEEN_MS): number {
  const [display, setDisplay] = React.useState(value)
  const previous = React.useRef(value)

  React.useEffect(() => {
    const from = previous.current
    previous.current = value
    if (from === value) return
    const reduce =
      typeof window === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
    if (reduce) {
      setDisplay(value)
      return
    }
    let frame = 0
    let start: number | null = null
    const tick = (now: number) => {
      if (start === null) start = now
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(from + (value - from) * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, duration])

  return display
}

function AnimatedCount({ value, className }: { value: number; className?: string }) {
  const display = useAnimatedNumber(value)
  return (
    <span
      data-slot="workspace-panel-count"
      data-value={value}
      className={cn("tabular-nums", className)}
    >
      {display}
    </span>
  )
}

/**
 * Used/total arrive as display strings ("4.2 GiB", "of 25 GiB"). The meter only
 * renders when both lead with a number and the total is positive.
 */
function storagePercentOf(used?: string, total?: string): number | null {
  if (!used || !total) return null
  const numberIn = (text: string) => {
    const match = text.replace(/,/g, "").match(/-?\d+(?:\.\d+)?/)
    if (!match) return null
    const value = Number.parseFloat(match[0])
    return Number.isFinite(value) ? value : null
  }
  const usedValue = numberIn(used)
  const totalValue = numberIn(total)
  if (usedValue === null || totalValue === null || totalValue <= 0) return null
  return Math.min(100, Math.max(0, Math.round((usedValue / totalValue) * 100)))
}

function WorkspacePanel({
  name,
  slug,
  plan,
  members = [],
  projects,
  storageUsed,
  storageTotal,
  onInvite,
  onOpenMember,
  className,
  variant,
  size,
  ...props
}: WorkspacePanelProps & WorkspacePanelVariantProps) {
  const [showAllMembers, setShowAllMembers] = React.useState(false)
  const rosterId = React.useId()
  const visible = members.slice(0, MAX_VISIBLE_MEMBERS)
  const hidden = members.slice(MAX_VISIBLE_MEMBERS)
  const overflow = hidden.length
  const storagePercent = storagePercentOf(storageUsed, storageTotal)

  const memberRow = (member: WorkspacePanelMember) => (
    <li key={member.id}>
      <button
        type="button"
        onClick={() => onOpenMember?.(member)}
        aria-label={onOpenMember ? `Open ${member.name}` : undefined}
        disabled={!onOpenMember}
        className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-1 py-1.5 text-left outline-none transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/45 focus-visible:bg-muted/45 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] active:bg-muted/70 disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none motion-reduce:active:scale-100"
      >
        <Avatar size="sm">
          <AvatarFallback className="font-dotmatrix text-[0.65rem]">
            {initialsOf(member.name, member.initials)}
          </AvatarFallback>
        </Avatar>
        <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {member.name}
        </span>
        <span className="max-w-[45%] shrink-0 truncate font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
          {member.role}
        </span>
      </button>
    </li>
  )

  return (
    <section
      data-slot="workspace-panel"
      aria-label={`${name} workspace`}
      className={cn(workspacePanelVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<FolderOpen size={16} weight="light" className="text-foreground" aria-hidden />}
        title={name}
        subtitle={slug ? <span className="font-dotmatrix text-[0.65rem]">{slug}</span> : undefined}
        right={
          <>
            {plan ? (
              <Badge variant="secondary" className="font-dotmatrix text-[0.65rem]">
                {plan}
              </Badge>
            ) : null}
            {onInvite ? (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={onInvite}
                className="min-h-11 sm:min-h-7"
              >
                <UserPlus weight="light" aria-hidden data-icon="inline-start" />
                Invite
              </Button>
            ) : null}
          </>
        }
      />

      <AgentTelemetryStrip
        className="s02-list-in motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100"
        cells={[
          { label: "Members", value: <AnimatedCount value={members.length} /> },
          ...(projects !== undefined
            ? [{ label: "Projects", value: <AnimatedCount value={projects} /> }]
            : []),
          ...(storageUsed ? [{ label: "Storage", value: storageUsed, detail: storageTotal }] : []),
        ]}
      />

      {storagePercent !== null ? (
        <div
          role="meter"
          aria-label="Storage used"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={storagePercent}
          aria-valuetext={`${storageUsed}${storageTotal ? ` ${storageTotal}` : ""} (${storagePercent}%)`}
          data-slot="workspace-panel-storage"
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted/60"
        >
          {/* Final width is always in the DOM; @starting-style grows it once on
              mount, and later quota changes tween the fill (500ms smooth). */}
          <div
            data-slot="workspace-panel-storage-fill"
            data-value={storagePercent}
            className="h-full rounded-full bg-brand transition-[width] duration-500 ease-[var(--ease-smooth)] starting:w-0 motion-reduce:transition-none"
            style={{ width: `${storagePercent}%` }}
          />
        </div>
      ) : null}

      {members.length > 0 ? (
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <AvatarGroup
              aria-label={`${members.length} members`}
              className="s02-list-in min-w-0 motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100"
            >
              {visible.map((member) => (
                <Avatar key={member.id} size="sm">
                  <AvatarFallback className="font-dotmatrix text-[0.65rem]">
                    {initialsOf(member.name, member.initials)}
                  </AvatarFallback>
                </Avatar>
              ))}
              {overflow > 0 ? (
                <AvatarGroupCount className="font-dotmatrix text-[0.65rem]">
                  <span
                    key={overflow}
                    data-slot="workspace-panel-overflow"
                    className="motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                  >
                    +{overflow}
                  </span>
                </AvatarGroupCount>
              ) : null}
            </AvatarGroup>
            <span className="min-w-0 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
              <AnimatedCount value={members.length} /> MEMBER{members.length === 1 ? "" : "S"}
            </span>
          </div>

          <ul
            aria-label="Workspace members"
            className="s02-list-in flex flex-col divide-y divide-border/25 motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100"
          >
            {visible.map(memberRow)}
          </ul>

          {overflow > 0 ? (
            <>
              <div
                id={rosterId}
                aria-hidden={!showAllMembers}
                inert={!showAllMembers}
                data-slot="workspace-panel-roster"
                data-open={showAllMembers ? "" : undefined}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  showAllMembers
                    ? "[grid-template-rows:1fr] opacity-100"
                    : "[grid-template-rows:0fr] opacity-0",
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <ul
                    aria-label="More workspace members"
                    className={cn(
                      "flex max-h-64 flex-col divide-y divide-border/25 overflow-y-auto overscroll-contain",
                      showAllMembers &&
                        "s02-list-in motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100",
                    )}
                  >
                    {hidden.map(memberRow)}
                  </ul>
                </div>
              </div>
              <button
                type="button"
                aria-expanded={showAllMembers}
                aria-controls={rosterId}
                onClick={() => setShowAllMembers((open) => !open)}
                className="flex min-h-11 w-full items-center gap-1.5 rounded-lg px-1 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/45 hover:text-foreground focus-visible:bg-muted/45 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] active:bg-muted/70 motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                <CaretDown
                  size={12}
                  weight="light"
                  aria-hidden
                  className={cn(
                    "transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    showAllMembers && "rotate-180",
                  )}
                />
                {showAllMembers ? "SHOW LESS" : `+${overflow} MORE`}
              </button>
            </>
          ) : null}
        </div>
      ) : (
        <p
          data-slot="workspace-panel-empty"
          className="rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          No members yet. Invite someone to start collaborating.
        </p>
      )}
    </section>
  )
}

export { WorkspacePanel }
