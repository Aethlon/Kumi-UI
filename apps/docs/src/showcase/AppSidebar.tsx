import type * as React from "react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@kumi/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@kumi/ui/sidebar"
import { NavGroup } from "./NavGroup"
import { SidebarBrand } from "./SidebarBrand"
import {
  ChevronDownIcon,
  type IconComponent as PhosphorIcon,
  AtomIcon as Atom,
  BookOpenIcon as BookOpen,
  ChartLineIcon as ChartLine,
  DatabaseIcon as Database,
  SettingsIcon as Gear,
  HeartbeatIcon as Heartbeat,
  PlayIcon as Play,
  ActivityIcon as Pulse,
  RocketLaunchIcon as RocketLaunch,
  LogOutIcon as SignOut,
  LayoutGridIcon as SquaresFour,
  UserIcon as User,
} from "@kumi/icons"

type NavIcon = PhosphorIcon

const overview: { label: string; icon: NavIcon; active?: boolean }[] = [
  { label: "Overview", icon: SquaresFour, active: true },
  { label: "Deployments", icon: RocketLaunch },
  { label: "Telemetry", icon: Heartbeat },
]

const agents: { label: string; icon: NavIcon; badge?: string }[] = [
  { label: "Runs", icon: Play, badge: "12" },
  { label: "Playbooks", icon: BookOpen },
  { label: "Vector store", icon: Database, badge: "04" },
]

const symbols: { label: string; icon: NavIcon }[] = [
  { label: "Throughput", icon: ChartLine },
  { label: "Pulse", icon: Pulse },
  { label: "Orbit", icon: Atom },
]

function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="px-3 pt-4">
        <SidebarBrand
          title="KUMI"
          subtitle="Agent ops / kumi"
          version="V2.4.0"
        />
      </SidebarHeader>

      <SidebarContent>
        <NavGroup label="Overview" defaultOpen>
          <SidebarGroupContent>
            <SidebarMenu>
              {overview.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    isActive={item.active}
                    tooltip={item.label}
                  >
                    <item.icon size={16} weight="light" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </NavGroup>

        <NavGroup label="Agents" defaultOpen>
          <SidebarGroupContent>
            <SidebarMenu>
              {agents.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton tooltip={item.label}>
                    <item.icon size={16} weight="light" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                  {item.badge ? (
                    <SidebarMenuBadge className="font-dotmatrix">
                      {item.badge}
                    </SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </NavGroup>

        <NavGroup label="Symbols" defaultOpen={false}>
          <SidebarGroupContent>
            <SidebarMenu>
              {symbols.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton tooltip={item.label}>
                    <item.icon size={16} weight="light" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </NavGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                    size="lg"
                    className="h-12 rounded-lg group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:p-2!"
                  >
                    <Avatar size="sm">
                      <AvatarFallback>JK</AvatarFallback>
                    </Avatar>
                    <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
                      <span className="text-sm font-normal text-foreground">
                        J. Keller
                      </span>
                      <span className="truncate text-xs font-normal text-muted-foreground">
                        ops@kumi.dev
                      </span>
                    </span>
                    <ChevronDownIcon className="ml-auto size-4 shrink-0" />
                  </SidebarMenuButton>
                }
              />
              <DropdownMenuContent
                align="start"
                side="top"
                sideOffset={8}
                className="w-(--sidebar-width)"
              >
                <DropdownMenuLabel>ACCOUNT</DropdownMenuLabel>
                <DropdownMenuItem>
                  <User size={16} weight="light" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Gear size={16} weight="light" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  <SignOut size={16} weight="light" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}

export { AppSidebar }
