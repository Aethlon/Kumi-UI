import * as React from "react"
import {
  ArrowUpRightIcon as ArrowUpRight,
  BellIcon as Bell,
  BookOpenIcon as BookOpen,
  BrainIcon as Brain,
  ChartBarIcon as ChartBar,
  ChevronDownIcon as CaretDown,
  CaretUpDownIcon as CaretUpDown,
  ClockCounterClockwiseIcon as ClockCounterClockwise,
  CreditCardIcon as CreditCard,
  DatabaseIcon as Database,
  MoreHorizontalIcon as DotsThree,
  FileTextIcon as FileText,
  FolderIcon as Folder,
  GaugeIcon as Gauge,
  GearSixIcon as GearSix,
  GraduationCapIcon as GraduationCap,
  SearchIcon as MagnifyingGlass,
  PlusIcon as Plus,
  ActivityIcon as Pulse,
  RocketIcon as Rocket,
  RocketLaunchIcon as RocketLaunch,
  ShieldCheckIcon as ShieldCheck,
  PanelLeftCloseIcon as SidebarSimple,
  StarIcon as Star,
  TrendDownIcon as TrendDown,
  TrendUpIcon as TrendUp,
  UsersIcon as Users,
} from "@kumi/icons"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"
import { Separator } from "@kumi/ui/separator"
import { cn } from "@kumi/utils"

/*
 * Workspace 01 — a full application shell assembled from shipped
 * primitives: workspace switcher, collapsible nav groups, projects list,
 * user footer, a top bar with sidebar toggle + breadcrumb, KPI cards and
 * a live fetch table. The sidebar hides below md and collapses on toggle
 * (persisted), nav clicks drive the breadcrumb section, and project
 * selection updates the readout above the KPIs.
 */

const SIDEBAR_KEY = "kumi-workspace01-sidebar-collapsed"

function loadSidebarCollapsed(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_KEY) === "1"
  } catch {
    return false
  }
}

const WORKSPACES = [
  { initials: "AC", name: "Acme Inc", plan: "Enterprise" },
  { initials: "GX", name: "Globex", plan: "Team" },
] as const

const PROJECTS = ["Design System", "Website Redesign", "Mobile App"] as const

interface NavItemDef {
  label: string
  icon: React.ReactNode
}

interface NavGroupDef {
  label: string
  items: NavItemDef[]
}

const iconProps = { size: 16, weight: "light" as const, "aria-hidden": true }

const NAV_GROUPS: NavGroupDef[] = [
  {
    label: "Platform",
    items: [
      { label: "Overview", icon: <Gauge {...iconProps} /> },
      { label: "Data Fetching", icon: <Database {...iconProps} /> },
      { label: "Activity", icon: <Pulse {...iconProps} /> },
      { label: "Team", icon: <Users {...iconProps} /> },
    ],
  },
  {
    label: "Playground",
    items: [
      { label: "History", icon: <ClockCounterClockwise {...iconProps} /> },
      { label: "Starred", icon: <Star {...iconProps} /> },
      { label: "Settings", icon: <GearSix {...iconProps} /> },
    ],
  },
  {
    label: "Models",
    items: [
      { label: "Model Library", icon: <Brain {...iconProps} /> },
      { label: "Deployments", icon: <RocketLaunch {...iconProps} /> },
      { label: "Usage", icon: <ChartBar {...iconProps} /> },
    ],
  },
  {
    label: "Documentation",
    items: [
      { label: "Introduction", icon: <BookOpen {...iconProps} /> },
      { label: "Get Started", icon: <Rocket {...iconProps} /> },
      { label: "Tutorials", icon: <GraduationCap {...iconProps} /> },
      { label: "Changelog", icon: <FileText {...iconProps} /> },
    ],
  },
  {
    label: "Settings",
    items: [
      { label: "General", icon: <GearSix {...iconProps} /> },
      { label: "Members", icon: <Users {...iconProps} /> },
      { label: "Billing", icon: <CreditCard {...iconProps} /> },
      { label: "Security", icon: <ShieldCheck {...iconProps} /> },
    ],
  },
]

interface FetchRow {
  id: number
  method: string
  path: string
  status: number
  duration: string
}

const INITIAL_FETCHES: FetchRow[] = [
  { id: 1, method: "GET", path: "/api/users", status: 200, duration: "42ms" },
  { id: 2, method: "POST", path: "/api/orders", status: 201, duration: "118ms" },
  { id: 3, method: "GET", path: "/api/products?limit=20", status: 200, duration: "67ms" },
  { id: 4, method: "PATCH", path: "/api/users/42", status: 422, duration: "96ms" },
  { id: 5, method: "GET", path: "/api/search?q=shoes", status: 200, duration: "74ms" },
  { id: 6, method: "DELETE", path: "/api/sessions/9", status: 204, duration: "31ms" },
]

const METHOD_TONES: Record<string, string> = {
  GET: "text-rx-emerald",
  POST: "text-rx-sky",
  PATCH: "text-rx-amber",
  DELETE: "text-rx-rose",
}

const KPIS = [
  {
    label: "Requests",
    value: "12.4K",
    delta: "+8%",
    deltaClass: "bg-rx-emerald/10 text-rx-emerald",
    deltaIcon: <TrendUp aria-hidden size={12} weight="light" />,
    caption: "vs last 24h",
  },
  {
    label: "p95 latency",
    value: "240ms",
    delta: "-12ms",
    deltaClass: "bg-rx-emerald/10 text-rx-emerald",
    deltaIcon: <TrendDown aria-hidden size={12} weight="light" />,
    caption: "vs last 24h",
  },
  {
    label: "Errors",
    value: "0.4%",
    delta: "+0.1%",
    deltaClass: "bg-rx-rose/10 text-rx-rose",
    deltaIcon: <TrendUp aria-hidden size={12} weight="light" />,
    caption: "vs last 24h",
  },
] as const

export function Workspace01Page() {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(loadSidebarCollapsed)
  const [workspaceIndex, setWorkspaceIndex] = React.useState(0)
  const [activeKey, setActiveKey] = React.useState("Platform:Data Fetching")
  const [openGroups, setOpenGroups] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(NAV_GROUPS.map((group) => [group.label, true])),
  )
  const [selectedProject, setSelectedProject] = React.useState<string>(PROJECTS[0])
  const [query, setQuery] = React.useState("")
  const [fetches, setFetches] = React.useState<FetchRow[]>(INITIAL_FETCHES)
  const fetchCounter = React.useRef(INITIAL_FETCHES.length)

  React.useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_KEY, sidebarCollapsed ? "1" : "0")
    } catch {
      /* storage unavailable */
    }
  }, [sidebarCollapsed])

  const workspace = WORKSPACES[workspaceIndex % WORKSPACES.length]
  const sectionLabel = activeKey.split(":")[1] ?? "Data Fetching"

  const needle = query.trim().toLowerCase()
  const visibleFetches = needle
    ? fetches.filter(
        (row) =>
          row.path.toLowerCase().includes(needle) ||
          row.method.toLowerCase().includes(needle) ||
          String(row.status).includes(needle),
      )
    : fetches

  function toggleGroup(label: string) {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  function addFetch() {
    fetchCounter.current += 1
    const id = fetchCounter.current
    setFetches((prev) => [
      { id, method: "GET", path: "/api/health", status: 200, duration: "38ms" },
      ...prev,
    ])
  }

  return (
    <div className="flex w-full overflow-hidden rounded-2xl border border-border/35 bg-background">
      {/* ---------------------------------------------------------- sidebar */}
      {!sidebarCollapsed ? (
        <aside
          aria-label="Workspace"
          className="hidden w-64 shrink-0 flex-col bg-background md:flex"
        >
          <div className="p-3">
            <button
              type="button"
              onClick={() =>
                setWorkspaceIndex((index) => (index + 1) % WORKSPACES.length)
              }
              aria-label={`Switch workspace (currently ${workspace.name})`}
              className="flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand font-dotmatrix text-xs text-brand-foreground"
              >
                {workspace.initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-normal text-foreground">
                  {workspace.name}
                </span>
                <span className="block truncate text-xs font-normal text-muted-foreground">
                  {workspace.plan}
                </span>
              </span>
              <CaretUpDown
                aria-hidden
                size={14}
                weight="light"
                className="shrink-0 text-muted-foreground"
              />
            </button>
          </div>

          <Separator />

          <nav aria-label="Workspace sections" className="flex-1 overflow-y-auto p-3">
            <div className="flex flex-col gap-4">
              {NAV_GROUPS.map((group) => {
                const open = openGroups[group.label] ?? true
                const bodyId = `ws01-group-${group.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
                return (
                  <div key={group.label}>
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.label)}
                      aria-expanded={open}
                      aria-controls={bodyId}
                      className="flex w-full items-center justify-between rounded-md px-2 py-1 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                        {group.label}
                      </span>
                      <CaretDown
                        aria-hidden
                        size={12}
                        weight="light"
                        className={cn(
                          "text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                          !open && "-rotate-90",
                        )}
                      />
                    </button>
                    <div
                      id={bodyId}
                      inert={!open}
                      className={cn(
                        "grid transition-[grid-template-rows] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                        open ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]",
                      )}
                    >
                      <ul className="flex flex-col gap-0.5 overflow-hidden pt-1">
                        {group.items.map((item) => {
                          const key = `${group.label}:${item.label}`
                          const active = activeKey === key
                          return (
                            <li key={key}>
                              <button
                                type="button"
                                onClick={() => setActiveKey(key)}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                                  active
                                    ? "bg-muted text-foreground shadow-[var(--shadow-surface)]"
                                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                                )}
                              >
                                <span className="shrink-0">{item.icon}</span>
                                <span className="min-w-0 flex-1 truncate">
                                  {item.label}
                                </span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                )
              })}

              <Separator className="my-1" />

              <div>
                <p className="px-2 py-1 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                  Projects
                </p>
                <ul className="flex flex-col gap-0.5 pt-1">
                  {PROJECTS.map((project) => {
                    const active = selectedProject === project
                    return (
                      <li key={project}>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-pressed={active}
                          className={cn(
                            "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                            active
                              ? "bg-muted text-foreground shadow-[var(--shadow-surface)]"
                              : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                          )}
                        >
                          <Folder aria-hidden size={16} weight="light" className="shrink-0" />
                          <span className="min-w-0 flex-1 truncate">{project}</span>
                          {active ? (
                            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
                          ) : null}
                        </button>
                      </li>
                    )
                  })}
                  <li>
                    <button
                      type="button"
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal text-muted-foreground outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/70 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <DotsThree aria-hidden size={16} weight="light" className="shrink-0" />
                      <span className="flex-1">More</span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </nav>

          <Separator />

          <div className="p-3">
            <button
              type="button"
              aria-label="Account: Maya Chen"
              className="flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-full border border-border/35 bg-muted font-dotmatrix text-xs text-foreground"
              >
                MC
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-normal text-foreground">
                  Maya Chen
                </span>
                <span className="block truncate text-xs font-normal text-muted-foreground">
                  maya@acme.com
                </span>
              </span>
              <CaretUpDown
                aria-hidden
                size={14}
                weight="light"
                className="shrink-0 text-muted-foreground"
              />
            </button>
          </div>
        </aside>
      ) : null}

      {/* ------------------------------------------------------- main column */}
      <div className="flex min-w-0 flex-1 flex-col bg-card">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border/35 px-3 sm:px-5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setSidebarCollapsed((value) => !value)}
            aria-expanded={!sidebarCollapsed}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <SidebarSimple aria-hidden size={16} weight="light" />
          </Button>
          <Separator orientation="vertical" className="h-5 w-px shrink-0 self-center" />
          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground"
          >
            <span className="hidden truncate sm:inline">Build Your Application</span>
            <span aria-hidden className="hidden text-muted-foreground/50 sm:inline">
              /
            </span>
            <span aria-current="page" className="truncate text-foreground">
              {sectionLabel}
            </span>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1.5">
            <div className="relative hidden lg:block">
              <MagnifyingGlass
                aria-hidden
                size={14}
                weight="light"
                className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Filter fetches…"
                aria-label="Filter recent fetches"
                className="h-8 w-44 pl-8 text-xs"
              />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              className="relative"
            >
              <Bell aria-hidden size={16} weight="light" />
              <span
                aria-hidden
                className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-rx-rose"
              />
            </Button>
            <Button type="button" size="sm" className="hidden sm:inline-flex" onClick={addFetch}>
              <Plus aria-hidden size={14} weight="light" />
              New fetch
            </Button>
          </div>
        </header>

        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {sectionLabel}
            </h2>
            <p
              aria-live="polite"
              className="mt-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
            >
              {selectedProject} · {sectionLabel} · {workspace.name}
            </p>
            <p className="mt-2 max-w-[62ch] text-sm font-normal text-muted-foreground">
              Requests, latency and errors for the selected project — live from
              the workspace edge.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {KPIS.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-border/35 bg-background p-5"
              >
                <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                  {kpi.label}
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="font-dotmatrix text-2xl text-foreground tabular-nums">
                    {kpi.value}
                  </span>
                  <Badge
                    variant="outline"
                    className={cn("border-transparent font-dotmatrix", kpi.deltaClass)}
                  >
                    {kpi.deltaIcon}
                    {kpi.delta}
                  </Badge>
                </div>
                <p className="mt-1.5 text-xs font-normal text-muted-foreground">
                  {kpi.caption}
                </p>
              </div>
            ))}
          </div>

          <section
            aria-label="Recent fetches"
            className="overflow-hidden rounded-2xl border border-border/35 bg-background"
          >
            <div className="flex flex-wrap items-center gap-2 border-b border-border/35 px-5 py-3.5">
              <h3 className="text-sm font-semibold text-foreground">Recent fetches</h3>
              <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                Last 24h · {visibleFetches.length} records
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="ml-auto gap-1"
                onClick={addFetch}
              >
                View all
                <ArrowUpRight aria-hidden size={14} weight="light" />
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[30rem] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border/35">
                    <th
                      scope="col"
                      className="px-5 py-2.5 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase"
                    >
                      Method
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-2.5 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase"
                    >
                      Path
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-2.5 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-2.5 text-right font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase"
                    >
                      Duration
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleFetches.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-border/35 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] last:border-b-0 hover:bg-muted/50"
                    >
                      <td className="px-5 py-2.5">
                        <span
                          className={cn(
                            "inline-flex rounded-md border border-border/35 bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-foreground",
                            METHOD_TONES[row.method],
                          )}
                        >
                          {row.method}
                        </span>
                      </td>
                      <td className="px-5 py-2.5 font-dotmatrix text-xs text-foreground">
                        {row.path}
                      </td>
                      <td className="px-5 py-2.5">
                        <Badge
                          variant="secondary"
                          className={cn(
                            "border-transparent font-dotmatrix tabular-nums",
                            row.status >= 400
                              ? "bg-rx-rose/10 text-rx-rose"
                              : "bg-rx-emerald/10 text-rx-emerald",
                          )}
                        >
                          {row.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-2.5 text-right font-dotmatrix text-xs text-muted-foreground tabular-nums">
                        {row.duration}
                      </td>
                    </tr>
                  ))}
                  {visibleFetches.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-5 py-8 text-center font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
                      >
                        No fetches match “{query.trim()}”
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
