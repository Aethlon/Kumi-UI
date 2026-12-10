import { FolderOpen, UserPlus } from "@phosphor-icons/react"

import { AgentSurfaceHeader, AgentTelemetryStrip } from "../agent-ui"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import type { WorkspacePanelProps } from "./workspace-panel.types"
import { workspacePanelVariants, type WorkspacePanelVariantProps } from "./workspace-panel.variants"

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
  const visible = members.slice(0, 5)
  const overflow = Math.max(0, members.length - visible.length)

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
              <Button type="button" variant="secondary" size="sm" onClick={onInvite}>
                <UserPlus weight="light" aria-hidden data-icon="inline-start" />
                Invite
              </Button>
            ) : null}
          </>
        }
      />

      <AgentTelemetryStrip
        cells={[
          { label: "Members", value: members.length },
          ...(projects !== undefined ? [{ label: "Projects", value: projects }] : []),
          ...(storageUsed ? [{ label: "Storage", value: storageUsed, detail: storageTotal }] : []),
        ]}
      />

      {members.length > 0 ? (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <AvatarGroup aria-label={`${members.length} members`}>
              {visible.map((member) => (
                <Avatar key={member.id} size="sm">
                  <AvatarFallback className="font-dotmatrix text-[0.65rem]">{initialsOf(member.name, member.initials)}</AvatarFallback>
                </Avatar>
              ))}
              {overflow > 0 ? <AvatarGroupCount className="font-dotmatrix text-[0.65rem]">+{overflow}</AvatarGroupCount> : null}
            </AvatarGroup>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
              {members.length} MEMBER{members.length === 1 ? "" : "S"}
            </span>
          </div>
          <ul className="flex flex-col divide-y divide-border/25">
            {visible.map((member) => (
              <li key={member.id}>
                <button
                  type="button"
                  onClick={() => onOpenMember?.(member)}
                  aria-label={onOpenMember ? `Open ${member.name}` : undefined}
                  className="flex min-h-10 w-full items-center gap-2.5 rounded-lg px-1 py-1.5 text-left transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 hover:bg-muted/45 disabled:pointer-events-none"
                  disabled={!onOpenMember}
                >
                  <Avatar size="sm">
                    <AvatarFallback className="font-dotmatrix text-[0.65rem]">{initialsOf(member.name, member.initials)}</AvatarFallback>
                  </Avatar>
                  <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{member.name}</span>
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">{member.role}</span>
                </button>
              </li>
            ))}
          </ul>
          {overflow > 0 ? (
            <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">+{overflow} MORE</p>
          ) : null}
        </div>
      ) : (
        <p className="rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground">
          No members yet. Invite someone to start collaborating.
        </p>
      )}
    </section>
  )
}

export { WorkspacePanel }
