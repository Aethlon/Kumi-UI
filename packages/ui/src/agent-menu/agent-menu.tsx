
import { cn } from "@kumi/utils"
import {
  ChevronDownIcon,
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CopyIcon as Copy,
  MoreHorizontalIcon as DotsThree,
  ExportIcon as Export,
  EyeIcon as Eye,
  PauseIcon as Pause,
  PlayIcon as Play,
  SquareIcon as Square,
} from "@kumi/icons"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { Button } from "../button/button"
import { agentMenuVariants, type AgentMenuVariantProps } from "./agent-menu.variants"
import type { AgentMenuItem, AgentMenuProps } from "./agent-menu.types"

function defaultItems(status?: AgentMenuProps["status"]): AgentMenuItem[] {
  const paused = status === "paused"
  return [
    {
      id: paused ? "resume" : "pause",
      label: paused ? "Resume run" : "Pause run",
      icon: paused ? <Play weight="light" aria-hidden="true" /> : <Pause weight="light" aria-hidden="true" />,
      shortcut: paused ? "R" : "P",
    },
    { id: "restart", label: "Restart run", icon: <ArrowCounterClockwise weight="light" aria-hidden="true" />, shortcut: "⇧R" },
    { id: "inspect", label: "Inspect details", icon: <Eye weight="light" aria-hidden="true" /> },
    { id: "duplicate", label: "Duplicate agent", icon: <Copy weight="light" aria-hidden="true" />, shortcut: "⌘D" },
    { id: "export", label: "Export transcript", icon: <Export weight="light" aria-hidden="true" /> },
  ]
}

function AgentMenu({
  agentName,
  status,
  items,
  triggerLabel,
  iconOnly = false,
  align = "end",
  onSelect,
  className,
  variant,
  size,
  ...props
}: AgentMenuProps & AgentMenuVariantProps) {
  const menuItems = items ?? defaultItems(status)
  const label = triggerLabel ?? agentName ?? "Agent"
  const buttonSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "default"

  return (
    <div
      data-slot="agent-menu"
      className={cn(agentMenuVariants({ variant, size }), className)}
      {...props}
    >
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={iconOnly ? `Open menu for ${agentName ?? "agent"}` : `Open actions for ${agentName ?? "agent"}`}
          render={<Button variant="ghost" size={iconOnly ? "icon-sm" : buttonSize} className="group" />}
        >
          {!iconOnly && status ? (
            <span
              role="img"
              aria-label={`Status ${status}`}
              data-slot="agent-menu-status-dot"
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                status === "running" && "bg-rx-sky s02-breathe",
                (status === "paused" || status === "waiting") && "bg-rx-amber",
                status === "failed" && "bg-rx-rose",
                status === "done" && "bg-rx-emerald",
                status === "idle" && "bg-muted-foreground/60",
              )}
            />
          ) : null}
          <DotsThree weight="light" aria-hidden="true" />
          {iconOnly ? null : (
            <>
              <span className="max-w-36 truncate">{label}</span>
              <ChevronDownIcon className="ml-auto text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] group-data-popup-open:rotate-180 motion-reduce:transition-none" />
            </>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align={align}
          className="min-w-52 pointer-coarse:[&_[data-slot=dropdown-menu-item]]:min-h-11"
        >
          {agentName ? <DropdownMenuLabel>{agentName}</DropdownMenuLabel> : null}
          {menuItems.map((item) => (
            <DropdownMenuItem
              key={item.id}
              variant={item.destructive ? "destructive" : "default"}
              disabled={item.disabled}
              onClick={() => onSelect?.(item.id, item)}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
              {item.shortcut ? <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut> : null}
            </DropdownMenuItem>
          ))}
          {items ? null : (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() =>
                  onSelect?.("stop", {
                    id: "stop",
                    label: "Stop run",
                    destructive: true,
                    icon: <Square weight="light" aria-hidden="true" />,
                  })
                }
              >
                <Square weight="light" aria-hidden="true" />
                <span className="truncate">Stop run</span>
                <DropdownMenuShortcut>⌘.</DropdownMenuShortcut>
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { AgentMenu }
