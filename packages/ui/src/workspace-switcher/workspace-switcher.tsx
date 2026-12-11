import * as React from "react"
import {
  CaretUpDownIcon as CaretUpDown,
  PlusIcon as Plus,
  UserPlusIcon as UserPlus,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { workspaceSwitcherVariants, type WorkspaceSwitcherVariantProps } from "./workspace-switcher.variants"
import type { WorkspaceSwitcherProps, WorkspaceSwitcherWorkspace } from "./workspace-switcher.types"

function initialsOf(workspace: WorkspaceSwitcherWorkspace): string {
  if (workspace.initials) return workspace.initials
  return workspace.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "?"
}

function WorkspaceSwitcher({
  workspaces,
  value,
  defaultValue,
  align = "start",
  disableCreate = false,
  onValueChange,
  onCreate,
  onInvite,
  className,
  variant,
  size,
  ...props
}: WorkspaceSwitcherProps & WorkspaceSwitcherVariantProps) {
  const [internal, setInternal] = React.useState<string | undefined>(
    () => defaultValue ?? workspaces.find((workspace) => workspace.id === value)?.id ?? workspaces[0]?.id,
  )
  const current = value ?? internal
  const selected = workspaces.find((workspace) => workspace.id === current) ?? workspaces[0]

  return (
    <div data-slot="workspace-switcher" className={cn(workspaceSwitcherVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={selected ? `Switch workspace, current ${selected.name}` : "Switch workspace"}
          render={<Button variant="outline" size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"} className="min-w-44 justify-start" />}
        >
          {selected ? (
            <>
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted font-dotmatrix text-xs text-foreground"
              >
                {initialsOf(selected)}
              </span>
              <span className="min-w-0 flex-1 truncate text-left">{selected.name}</span>
              {selected.plan ? <Badge variant="secondary">{selected.plan}</Badge> : null}
            </>
          ) : (
            <span className="text-muted-foreground">Select workspace</span>
          )}
          <CaretUpDown weight="light" aria-hidden="true" className="ml-auto text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] group-data-popup-open:rotate-180 motion-reduce:transition-none" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="min-w-60 w-60 max-w-[calc(100vw-1.5rem)] pointer-coarse:[&_[data-slot=dropdown-menu-item]]:min-h-11 pointer-coarse:[&_[data-slot=dropdown-menu-radio-item]]:min-h-11">
          <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={current ?? ""}
            onValueChange={(id) => {
              const workspace = workspaces.find((entry) => entry.id === id)
              if (!workspace) return
              setInternal(id)
              onValueChange?.(id, workspace)
            }}
          >
            {workspaces.map((workspace) => (
              <DropdownMenuRadioItem key={workspace.id} value={workspace.id}>
                <span
                  aria-hidden="true"
                  className="flex size-5 shrink-0 items-center justify-center rounded-md bg-muted font-dotmatrix text-xs text-foreground"
                >
                  {initialsOf(workspace)}
                </span>
                <span className="min-w-0 flex-1 truncate">{workspace.name}</span>
                {workspace.plan ? <span className="font-dotmatrix text-xs text-muted-foreground">{workspace.plan}</span> : null}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled={disableCreate} onClick={() => onCreate?.()}>
            <Plus weight="light" aria-hidden="true" />
            <span className="truncate">Create workspace</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onInvite?.()}>
            <UserPlus weight="light" aria-hidden="true" />
            <span className="truncate">Invite members</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { WorkspaceSwitcher }
