import { Pulse, Stack } from "@phosphor-icons/react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const ITEMS = [
  { label: "Telemetry", icon: Pulse, active: true },
  { label: "Components", icon: Stack, active: false },
]

export default function SidebarDemo() {
  return (
    <SidebarProvider className="h-72 min-h-0 overflow-hidden rounded-2xl bg-muted/20">
      <Sidebar collapsible="none">
        <SidebarHeader>
          <p className="px-2 font-dotmatrix text-xs text-muted-foreground">
            AETHLON / 02
          </p>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Relays</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {ITEMS.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton isActive={item.active}>
                      <item.icon weight="light" />
                      {item.label}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="bg-background p-4">
        <div className="flex items-center gap-2">
          <SidebarTrigger />
          <p className="font-normal text-sm text-muted-foreground">
            Inset content
          </p>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
