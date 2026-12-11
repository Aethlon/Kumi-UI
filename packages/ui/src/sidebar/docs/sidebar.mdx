import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@kumi/ui/sidebar"

# Sidebar

Sidebar is the app-frame navigation rail: collapsible on desktop, a sheet on mobile, with grouped menu sections, tooltips in icon mode, and a keyboard shortcut to toggle. It owns open state through `SidebarProvider` and exposes it with the `useSidebar` hook.

Use Sidebar for the primary navigation of an application surface — sections, destinations, and account actions in the footer. For in-page wayfinding use tabs or a navigation rail; for a header menu use Navbar or NavigationMenu instead.

## Installation

```bash
npx shadcn@latest add @kumi/sidebar
```

## Usage

```tsx
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@kumi/ui/sidebar"

<SidebarProvider className="h-72 min-h-0 overflow-hidden rounded-2xl bg-muted/20">
  <Sidebar collapsible="none">
    <SidebarHeader>
      <p className="px-2 font-dotmatrix text-xs text-muted-foreground">AETHLON / 02</p>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Relays</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem><SidebarMenuButton isActive={true}>Telemetry</SidebarMenuButton></SidebarMenuItem>
            <SidebarMenuItem><SidebarMenuButton>Components</SidebarMenuButton></SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <SidebarInset className="bg-background p-4">
    <div className="flex items-center gap-2">
      <SidebarTrigger />
      <p className="text-sm font-normal text-muted-foreground">Inset content</p>
    </div>
  </SidebarInset>
</SidebarProvider>
```

<div className="mt-6">
  <SidebarProvider className="h-72 min-h-0 overflow-hidden rounded-2xl bg-muted/20">
    <Sidebar collapsible="none">
      <SidebarHeader>
        <p className="px-2 font-dotmatrix text-xs text-muted-foreground">AETHLON / 02</p>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Relays</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem><SidebarMenuButton isActive={true} tooltip="Telemetry">Telemetry</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton tooltip="Components">Components</SidebarMenuButton></SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    <SidebarInset className="bg-background p-4">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <p className="text-sm font-normal text-muted-foreground">Inset content</p>
      </div>
    </SidebarInset>
  </SidebarProvider>
</div>

## API

- `SidebarProvider` — owns the state. `defaultOpen`, or controlled via `open` and `onOpenChange`. Persists to the `sidebar_state` cookie for 7 days and binds Ctrl/Cmd+B.
- `Sidebar` — the rail itself. `side` is `left` or `right`; `variant` is `sidebar`, `floating`, or `inset`; `collapsible` is `offcanvas`, `icon`, or `none` (static rail, as in the demo).
- `SidebarTrigger` — ghost icon button that toggles. `SidebarRail` is the hover strip on the rail edge that does the same.
- `SidebarInset` — the main content region beside the rail; pair it with `variant="inset"` for the inset frame look.
- `SidebarHeader`, `SidebarFooter`, `SidebarContent`, `SidebarSeparator` — layout slots for branding, account actions, and the scrollable middle.
- `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupContent`, `SidebarGroupAction` — labelled menu sections. Labels hide in icon-collapsed mode; the action is a small trailing button.
- `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton` — the nav list. MenuButton takes `isActive`, `variant` (`default` or `outline`), `size` (`default`, `sm`, `lg`), and `tooltip` (string or tooltip props) for icon mode.
- `SidebarMenuBadge` — trailing count chip. `SidebarMenuAction` — trailing icon button (`showOnHover`). `SidebarMenuSub` and friends nest submenus; `SidebarMenuSkeleton` renders loading rows. `SidebarInput` is a search field sized for the rail. `useSidebar` returns `state`, `open`, `isMobile`, and `toggleSidebar`.

## Accessibility

- `SidebarTrigger` announces "Expand sidebar" or "Collapse sidebar" and carries sr-only text; menu buttons are real buttons with the standard focus-visible ring.
- In icon-collapsed mode, pass `tooltip` on each `SidebarMenuButton` so icon-only nav still has names. Group labels are visual only — use landmarks and aria-labels at the app level for structure.
- On mobile the rail becomes a Sheet with a sr-only title and description, so the dialog semantics arrive without extra wiring.

## Motion

- Desktop collapse and expand transition width and position over 200ms with a linear ease; the trigger icon cross-fades and rotates on the smooth ease.
- Menu buttons use snappy hover and active washes, and the mobile sheet follows the standard overlay motion.
- The global `prefers-reduced-motion` rules collapse these transitions for users who opt out.

## When to use

- Primary app navigation with sections, destinations, and footer account actions.
- Surfaces that need collapse-to-icons or off-canvas mobile nav.
- Nested destinations via menu sub-buttons.

## When not to use

- In-page tabs and local wayfinding — use Tabs or NavigationRail.
- Header-level menus and marketing nav — use Navbar or NavigationMenu.
- A second sidebar inside a panel — one provider per app frame.


## Motion and touch

Menu buttons carry 44px touch targets (pointer-coarse), eased hover/focus fill, press scale, and a brand bar on the active item plus data-active; the mobile variant is a Sheet with its own staged motion.
