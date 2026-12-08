import { useMemo, useState } from "react"
import { motion } from "motion/react"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"
import { Gear, Moon, SignOut, Sun, User } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { NavGroup } from "@/showcase/NavGroup"
import { SidebarBrand } from "@/showcase/SidebarBrand"
import { useTheme } from "@/lib/theme"
import { ChevronDownIcon } from "@/lib/icons"
import { Kbd } from "@/components/ui/kbd"

export type NavItem = {
  id: string
  label: string
  icon: PhosphorIcon
}

export type NavGroupData = {
  label: string
  items: NavItem[]
}

function ActiveDot({ active }: { active: boolean }) {
  return (
    <motion.span
      aria-hidden
      className="ml-auto size-1.5 shrink-0 rounded-full bg-brand"
      initial={false}
      animate={{
        scale: active ? 1 : 0.35,
        opacity: active ? 1 : 0,
      }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    />
  )
}

function NavSidebar({
  groups,
  selectedId,
  onNavigate,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  groups: NavGroupData[]
  selectedId: string
  onNavigate: (id: string) => void
}) {
  const [query, setQuery] = useState("")
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"

  const q = query.trim().toLowerCase()
  const filtered = useMemo(() => {
    if (!q) return null
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.label.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.items.length > 0)
  }, [groups, q])

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="px-3 pt-4">
        <SidebarBrand
          title="KUMI"
          subtitle="Component library / 02"
          version="V2.4.0"
        />
        <div className="relative px-1 pt-1 group-data-[collapsible=icon]:hidden">
          <SidebarInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter components"
            aria-label="Filter components"
            className="pr-10"
          />
          <Kbd className="absolute top-1/2 right-2.5 -translate-y-1/2">
            ⌘K
          </Kbd>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {filtered ? (
          <SidebarGroup>
            <SidebarGroupLabel>
              Results / {filtered.reduce((n, g) => n + g.items.length, 0)}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {filtered.map((group) =>
                  group.items.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={item.id === selectedId}
                        onClick={() => onNavigate(item.id)}
                        tooltip={item.label}
                      >
                        <item.icon
                          size={16}
                          weight="light"
                          className="transition-transform duration-300 ease-[var(--ease-smooth)] group-hover/menu-button:translate-x-0.5"
                        />
                        <span>{item.label}</span>
                        <ActiveDot active={item.id === selectedId} />
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ) : (
          groups.map((group) => (
            <NavGroup
              key={group.label}
              label={group.label}
              count={group.items.length}
              defaultOpen
            >
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={item.id === selectedId}
                        onClick={() => onNavigate(item.id)}
                        tooltip={item.label}
                      >
                        <item.icon
                          size={16}
                          weight="light"
                          className="transition-transform duration-300 ease-[var(--ease-smooth)] group-hover/menu-button:translate-x-0.5"
                        />
                        <span>{item.label}</span>
                        <ActiveDot active={item.id === selectedId} />
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </NavGroup>
          ))
        )}
      </SidebarContent>

      <SidebarFooter>
        <div className="px-2 pb-1 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-2 rounded-lg bg-muted/60 px-2.5 py-2">
            <span className="size-1.5 shrink-0 rounded-full bg-brand s02-breathe" />
            <span className="font-dotmatrix text-xs text-muted-foreground">
              ALL SYSTEMS LIVE
            </span>
            <span className="ml-auto font-dotmatrix text-[10px] text-muted-foreground/50">
              128 AGENTS
            </span>
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={toggleTheme}
              tooltip={isDark ? "Light theme" : "Dark theme"}
            >
              {isDark ? (
                <Sun size={16} weight="light" />
              ) : (
                <Moon size={16} weight="light" />
              )}
              <span>{isDark ? "Light theme" : "Dark theme"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton size="lg" className="h-12 rounded-lg">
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
                    <ChevronDownIcon className="ml-auto size-4 shrink-0 opacity-60" />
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

export { NavSidebar }
