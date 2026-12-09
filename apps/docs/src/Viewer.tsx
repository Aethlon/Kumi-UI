import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { List, MagnifyingGlass, Moon, Star, Sun } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@kumi/ui/command"
import { Kbd } from "@kumi/ui/kbd"
import { Toaster } from "@kumi/ui/toast"
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  SearchIcon,
  XIcon,
} from "@kumi/icons"
import { useTheme } from "@kumi/ui/theme"
import { cn } from "@kumi/utils"

const Gallery = lazy(() => import("./showcase/Gallery"))

import { DEMO_BY_SLUG, DEMOS, demosByCategory } from "./demos"
import { navigate, parseHash, useRoute } from "./route"
import { ComponentView } from "./ComponentView"
import { Installation } from "./pages/Installation"
import { Overview } from "./pages/Overview"
import { Theming } from "./pages/Theming"
import { Create } from "./pages/Create"
import { AgentGallery } from "./pages/AgentGallery"
import { Tokens } from "./pages/Tokens"
import { DocsIndex } from "./pages/DocsIndex"
import { MdxDoc } from "./pages/MdxDoc"

interface NavItem {
  id: string
  label: string
}

const PAGES: NavItem[] = [
  { id: "", label: "Overview" },
  { id: "tokens", label: "Design tokens" },
  { id: "installation", label: "Installation" },
  { id: "theming", label: "Theming" },
  { id: "docs", label: "Docs" },
  { id: "create", label: "Theme generator" },
  { id: "agents", label: "Agent gallery" },
]

const NAV_COLLAPSED_KEY = "kumi-nav-collapsed"
const NAV_FAVORITES_KEY = "kumi-favorites"

/* Edge-drawer gesture. The strip is 24px wide, opened by a mostly
   horizontal drag past 64px or 0.35px/ms; vertical motion is left to the
   browser (pan-y), never hijacked. */
const SWIPE_EDGE = 24
const SWIPE_COMMIT = 64
const SWIPE_VELOCITY = 0.35
const SHEET_TWEEN = "transform 320ms var(--ease-smooth)"
const SCRIM_TWEEN = "opacity 320ms var(--ease-smooth)"
/* Stable style objects: React skips diffing when the reference is equal,
   which lets the gesture write transforms imperatively without a render. */
const SHEET_CLOSED_STYLE = { transform: "translate3d(-100%, 0, 0)" } as const
const SCRIM_CLOSED_STYLE = {
  opacity: 0,
  transition: SCRIM_TWEEN,
} as const

function loadCollapsed(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(NAV_COLLAPSED_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {}
    }
    return Object.fromEntries(
      Object.entries(parsed as Record<string, unknown>).filter(
        (entry): entry is [string, boolean] => typeof entry[1] === "boolean",
      ),
    )
  } catch {
    return {}
  }
}

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(NAV_FAVORITES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (entry): entry is string => typeof entry === "string",
    )
  } catch {
    return []
  }
}

function NavGroup({
  label,
  items,
  route,
  onNavigate,
  expanded,
  onToggle,
  favorites,
  onToggleFavorite,
  touch = false,
  idPrefix,
}: {
  label: string
  items: NavItem[]
  route: string
  onNavigate: (id: string) => void
  expanded: boolean
  onToggle: () => void
  favorites: ReadonlySet<string>
  onToggleFavorite: (id: string) => void
  /** Sheet variant: 44px rows for touch, no hover-only affordances. */
  touch?: boolean
  /** Keeps the two mounted nav copies (sidebar + sheet) from sharing DOM ids. */
  idPrefix: string
}) {
  const bodyId = `${idPrefix}-nav-group-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={bodyId}
        className={cn(
          "flex w-full items-center gap-1.5 rounded-md px-2 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
          touch ? "min-h-11" : "pb-1.5",
        )}
      >
        <ChevronDownIcon
          aria-hidden
          className={cn(
            "size-3.5 shrink-0 text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
            expanded ? "rotate-0" : "-rotate-90",
          )}
        />
        <span className="text-micro flex-1 text-left">{label}</span>
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
          {items.length}
        </span>
      </button>
      <div
        id={bodyId}
        inert={!expanded}
        className={cn(
          "grid transition-[grid-template-rows] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
          expanded ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]",
        )}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-0.5">
            {items.map((item) => {
              const active =
                route === item.id ||
                (item.id === "docs" && route.startsWith("docs/"))
              const favorite = favorites.has(item.id)
              return (
                <li key={item.id} className="group/navitem relative">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative w-full rounded-lg py-1.5 pr-8 pl-3 text-left text-sm outline-none transition-all duration-[var(--duration-layout)] ease-[var(--ease-smooth)] hover:translate-x-0.5 focus-visible:ring-3 focus-visible:ring-ring/50",
                      touch && "min-h-11 py-2.5",
                      active
                        ? "bg-muted font-normal text-foreground"
                        : "font-normal text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-1/2 left-0 h-4 w-[3px] -translate-y-1/2 rounded-full bg-brand opacity-0 transition-all duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:scale-y-100 group-hover:opacity-100",
                        active ? "scale-y-100 opacity-100" : "scale-y-50",
                      )}
                    />
                    <span className="block truncate">{item.label}</span>
                  </button>
                  <button
                    type="button"
                    aria-label={
                      favorite
                        ? `Remove ${item.label} from favorites`
                        : `Add ${item.label} to favorites`
                    }
                    aria-pressed={favorite}
                    onClick={(event) => {
                      event.stopPropagation()
                      onToggleFavorite(item.id)
                    }}
                    className={cn(
                      "absolute top-1/2 right-1.5 flex size-6 -translate-y-1/2 items-center justify-center rounded-md outline-none transition-opacity duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                      touch && "right-0 size-11",
                      favorite
                        ? "text-brand opacity-100"
                        : "text-muted-foreground opacity-0 group-focus-within/navitem:opacity-100 group-hover/navitem:opacity-100 hover:text-foreground",
                    )}
                  >
                    <Star
                      aria-hidden
                      size={14}
                      weight={favorite ? "fill" : "light"}
                    />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}

function SidebarNav({
  route,
  onNavigate,
  onOpenSearch,
  variant = "sidebar",
  onClose,
  active = true,
}: {
  route: string
  onNavigate: (id: string) => void
  onOpenSearch: () => void
  /** "sheet" is the mobile drawer: bigger targets, close affordance. */
  variant?: "sidebar" | "sheet"
  onClose?: () => void
  /** False for the always-mounted sheet while it is off-screen. */
  active?: boolean
}) {
  const inSheet = variant === "sheet"
  const groups = demosByCategory()
  const [query, setQuery] = useState("")
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(
    loadCollapsed,
  )
  const [favorites, setFavorites] = useState<string[]>(loadFavorites)
  const searchRef = useRef<HTMLInputElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)

  const baseGroups: { label: string; items: NavItem[] }[] = [
    { label: "Getting started", items: PAGES },
    ...groups.map((group) => ({
      label: group.category,
      items: group.demos.map((demo) => ({
        id: `components/${demo.slug}`,
        label: demo.title,
      })),
    })),
    { label: "More", items: [{ id: "showcase", label: "Full showcase" }] },
  ]

  const labelById = new Map(
    baseGroups.flatMap((group) => group.items).map((item) => [item.id, item.label]),
  )
  const favoriteItems: NavItem[] = favorites.flatMap((id) => {
    const label = labelById.get(id)
    return label ? [{ id, label }] : []
  })
  const allGroups: { label: string; items: NavItem[] }[] = [
    ...(favoriteItems.length > 0
      ? [{ label: "Favorites", items: favoriteItems }]
      : []),
    ...baseGroups,
  ]

  const searching = query.trim().length > 0
  const normalizedQuery = query.trim().toLowerCase()
  const matches = (item: NavItem) =>
    item.label.toLowerCase().includes(normalizedQuery) ||
    item.id.toLowerCase().includes(normalizedQuery)
  const visibleGroups = allGroups
    .map((group) => ({
      ...group,
      items: searching ? group.items.filter(matches) : group.items,
    }))
    .filter((group) => group.items.length > 0)
  const resultCount = searching
    ? new Set(
        baseGroups
          .flatMap((group) => group.items)
          .filter(matches)
          .map((item) => item.id),
      ).size
    : 0
  const favoriteSet = new Set(favorites)

  useEffect(() => {
    try {
      localStorage.setItem(NAV_COLLAPSED_KEY, JSON.stringify(collapsed))
    } catch {
      /* storage unavailable */
    }
  }, [collapsed])

  useEffect(() => {
    try {
      localStorage.setItem(NAV_FAVORITES_KEY, JSON.stringify(favorites))
    } catch {
      /* storage unavailable */
    }
  }, [favorites])

  // The group containing the active route always expands on navigation.
  useEffect(() => {
    const containing = allGroups
      .filter((group) => group.items.some((item) => item.id === route))
      .map((group) => group.label)
    if (containing.length === 0) return
    setCollapsed((prev) => {
      if (!containing.some((label) => prev[label])) return prev
      const next = { ...prev }
      for (const label of containing) delete next[label]
      return next
    })
    // allGroups is rebuilt every render; route + favorites drive this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route, favorites])

  // Keep the active item visible inside the scrolling sidebar.
  useEffect(() => {
    if (!active) return
    let innerFrame = 0
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => {
        scrollRef.current
          ?.querySelector('[aria-current="page"]')
          ?.scrollIntoView({ block: "nearest" })
      })
    })
    return () => {
      cancelAnimationFrame(outerFrame)
      cancelAnimationFrame(innerFrame)
    }
  }, [route, active])

  // "/" focuses the sidebar filter unless the user is already typing.
  useEffect(() => {
    if (!active) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
        return
      }
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return
      }
      event.preventDefault()
      searchRef.current?.focus()
      searchRef.current?.select()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [active])

  function toggleGroup(label: string) {
    setCollapsed((prev) => {
      const next = { ...prev }
      if (next[label]) {
        delete next[label]
      } else {
        next[label] = true
      }
      return next
    })
  }

  function toggleFavorite(id: string) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id],
    )
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Non-scrolling header — brand, filter and command palette stay pinned
          while only the nav list below scrolls. */}
      <div
        className={cn(
          "flex shrink-0 flex-col gap-4 pt-4",
          inSheet ? "px-4 pb-4" : "px-3 pb-3",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate("")}
            className={cn(
              "flex min-w-0 items-center gap-2.5 rounded-lg px-1.5 py-1 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              inSheet && "min-h-11",
            )}
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-foreground font-dotmatrix text-xs text-background">
              k
            </span>
            <span className="min-w-0">
              <span className="block text-sm leading-none font-normal text-foreground">
                kumi<span className="text-brand">.</span>
              </span>
              <span className="mt-1 block font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                UI · MIT
              </span>
            </span>
          </button>
          {inSheet && onClose ? (
            <Button
              variant="ghost"
              size="icon"
              className="-mr-2 size-11 shrink-0"
              onClick={onClose}
              aria-label="Close navigation"
              data-autofocus
            >
              <XIcon />
            </Button>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
        <div className="relative">
          <MagnifyingGlass
            aria-hidden
            weight="light"
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("")
            }}
            placeholder="Filter components…"
            aria-label="Filter navigation"
            className={cn("pr-8 pl-8", inSheet && "h-11 pr-11")}
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear filter"
              onClick={() => setQuery("")}
              className={cn(
                "absolute top-1/2 flex -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
                inSheet ? "right-1.5 size-8" : "right-1.5 size-6",
              )}
            >
              <XIcon className="size-3.5" />
            </button>
          ) : (
            <Kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2">
              /
            </Kbd>
          )}
        </div>
        {searching && (
          <p
            role="status"
            aria-live="polite"
            className="px-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground"
          >
            {`${resultCount} results`}
          </p>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onOpenSearch}
          className={cn(
            "justify-between text-muted-foreground",
            inSheet && "h-11",
          )}
        >
          <span className="flex items-center gap-2">
            <SearchIcon />
            Command palette
          </span>
          <Kbd>⌘K</Kbd>
        </Button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className={cn(
          "min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4",
          inSheet ? "px-4" : "px-3",
        )}
      >
        <nav className="flex flex-col gap-5">
          {visibleGroups.map((group) => (
            <NavGroup
              key={group.label}
              label={group.label}
              items={group.items}
              route={route}
              onNavigate={onNavigate}
              expanded={searching || !collapsed[group.label]}
              onToggle={() => toggleGroup(group.label)}
              favorites={favoriteSet}
              onToggleFavorite={toggleFavorite}
              touch={inSheet}
              idPrefix={inSheet ? "sheet" : "sidebar"}
            />
          ))}
          {searching && resultCount === 0 && (
            <p className="px-2 text-sm font-normal text-muted-foreground">
              {`No results for “${query.trim()}”`}
            </p>
          )}
        </nav>
      </div>

      <div
        className={cn(
          "shrink-0 pb-4",
          inSheet ? "border-t border-border/40 px-4 pt-3" : "px-3",
        )}
      >
        {inSheet ? (
          <div className="mb-3 flex flex-col gap-1.5 px-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
            <span className="flex items-center justify-between gap-3">
              Open navigation
              <Kbd>[</Kbd>
            </span>
            <span className="flex items-center justify-between gap-3">
              Close
              <Kbd>Esc</Kbd>
            </span>
            <span className="flex items-center justify-between gap-3">
              Command palette
              <Kbd>⌘K</Kbd>
            </span>
            <span className="mt-1 text-[0.6rem] leading-relaxed">
              Swipe in from the left edge to open.
            </span>
          </div>
        ) : null}
        <p className="px-1.5 pt-3 font-dotmatrix text-[0.65rem] text-muted-foreground">
          {`${DEMOS.length} COMPONENTS · V0.1.0`}
        </p>
      </div>
    </div>
  )
}

function routeTitle(route: string) {
  const { path, segments } = parseHash(route)
  if (path === "") return "Overview"
  if (segments[0] === "components") {
    return DEMO_BY_SLUG.get(segments[1] ?? "")?.title ?? "Component not found"
  }
  if (segments[0] === "docs") {
    const slug = (segments[1] ?? "").replace(/-/g, " ")
    return slug ? `${slug.charAt(0).toUpperCase()}${slug.slice(1)} guide` : "Docs"
  }
  switch (path) {
    case "tokens":
      return "Design tokens"
    case "installation":
      return "Installation"
    case "theming":
      return "Theming"
    case "create":
      return "Theme generator"
    case "agents":
      return "Agent gallery"
    case "showcase":
      return "Full showcase"
    default:
      return "Page not found"
  }
}

/* Stamp the current history entry so a later arrival on it can be read as
   back/forward (internal hash pushes start with a null state). */
function stampRouteState(route: string) {
  try {
    const previous = (history.state ?? {}) as Record<string, unknown>
    history.replaceState({ ...previous, kumiRoute: route }, "")
  } catch {
    /* history unavailable */
  }
}

interface PageContext {
  title: string
  /** Group label as it appears in the mobile sheet — keeps wayfinding honest. */
  section: string
  /** Present only when there is a real parent page to return to. */
  parent?: { label: string; route: string }
}

function pageContext(route: string): PageContext {
  const { path, segments } = parseHash(route)
  if (path === "") return { title: "Overview", section: "Getting started" }
  if (segments[0] === "components") {
    return {
      title: DEMO_BY_SLUG.get(segments[1] ?? "")?.title ?? "Component not found",
      section: "Components",
      parent: { label: "Overview", route: "" },
    }
  }
  if (segments[0] === "docs") {
    return segments[1]
      ? {
          title: routeTitle(route),
          section: "Docs",
          parent: { label: "Docs", route: "docs" },
        }
      : { title: "Docs", section: "Getting started" }
  }
  return { title: routeTitle(route), section: "Getting started" }
}

function Header({
  route,
  navOpen,
  onOpenNav,
  onOpenSearch,
  onNavigate,
}: {
  route: string
  navOpen: boolean
  onOpenNav: () => void
  onOpenSearch: () => void
  onNavigate: (id: string) => void
}) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"
  const context = pageContext(route)

  const crumbs =
    route === ""
      ? ["Overview"]
      : route.startsWith("components/")
        ? ["Components", context.title]
        : route.startsWith("docs/")
          ? ["Docs", context.title]
          : [context.title]

  return (
    <header className="sticky top-0 z-20 bg-background">
      <div className="flex h-14 items-center gap-1 px-2 sm:px-4 md:gap-2 md:px-8">
        <Button
          id="nav-trigger"
          variant="ghost"
          size="icon"
          className="size-11 shrink-0 md:hidden"
          onClick={onOpenNav}
          aria-label="Open navigation"
          aria-expanded={navOpen}
          aria-controls="mobile-navigation"
        >
          <List size={18} weight="light" aria-hidden />
        </Button>

        {/* Mobile: current page, with its section above it. Depth routes get a
            back affordance; the whole block is one 44px-tall target so the
            header stays a single row at 390. */}
        <div className="flex min-w-0 flex-1 items-center md:hidden">
          {context.parent ? (
            <button
              type="button"
              onClick={() => onNavigate(context.parent!.route)}
              aria-label={`Back to ${context.parent.label}`}
              className="flex min-h-11 min-w-0 items-center gap-1.5 rounded-lg pr-2 pl-1 text-left outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <ChevronLeftIcon
                aria-hidden
                className="size-4 shrink-0 text-muted-foreground"
              />
              <span className="min-w-0">
                <span className="text-micro block truncate leading-none">
                  {context.section}
                </span>
                <span className="mt-1 block truncate text-sm leading-tight font-normal text-foreground">
                  {context.title}
                </span>
              </span>
            </button>
          ) : (
            <div className="min-w-0 pl-1">
              <span className="text-micro block truncate leading-none">
                {context.section}
              </span>
              <span className="mt-1 block truncate text-sm leading-tight font-normal text-foreground">
                {context.title}
              </span>
            </div>
          )}
        </div>

        {/* Desktop: breadcrumb — unchanged behaviour, tighter semantics. */}
        <nav
          aria-label="Breadcrumb"
          className="hidden min-w-0 items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground md:flex"
        >
          {crumbs.map((crumb, index) => (
            <span key={crumb} className="flex min-w-0 items-center gap-1.5">
              {index > 0 && <span className="text-muted-foreground/50">/</span>}
              <span
                aria-current={index === crumbs.length - 1 ? "page" : undefined}
                className={cn(
                  "truncate",
                  index === crumbs.length - 1 && "text-foreground",
                )}
              >
                {crumb}
              </span>
            </span>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-0.5 md:gap-1.5">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenSearch}
            className="hidden w-44 justify-between text-muted-foreground md:flex"
          >
            <span className="flex items-center gap-2">
              <SearchIcon />
              Search
            </span>
            <Kbd>⌘K</Kbd>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenSearch}
            className="size-11 md:hidden"
            aria-label="Search components"
          >
            <SearchIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="size-11 md:size-7"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <Sun weight="light" /> : <Moon weight="light" />}
          </Button>
        </div>
      </div>
    </header>
  )
}

function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const groups = demosByCategory()

  function go(path: string) {
    navigate(path)
    onOpenChange(false)
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <Command>
        <CommandInput placeholder="Search components…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem onSelect={() => go("")}>Overview</CommandItem>
            <CommandItem onSelect={() => go("tokens")}>
              Design tokens
            </CommandItem>
            <CommandItem onSelect={() => go("docs")}>Docs</CommandItem>
            <CommandItem onSelect={() => go("showcase")}>
              Full showcase
            </CommandItem>
          </CommandGroup>
          {groups.map((group) => (
            <CommandGroup key={group.category} heading={group.category}>
              {group.demos.map((demo) => (
                <CommandItem
                  key={demo.slug}
                  onSelect={() => go(`components/${demo.slug}`)}
                >
                  {demo.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}

function ComponentPage({ slug }: { slug: string }) {
  const entry = DEMO_BY_SLUG.get(slug)
  const index = DEMOS.findIndex((demo) => demo.slug === slug)
  const previous = index > 0 ? DEMOS[index - 1] : undefined
  const next = index >= 0 && index < DEMOS.length - 1 ? DEMOS[index + 1] : undefined

  if (!entry) {
    return (
      <div className="py-16">
        <p className="text-micro">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          No demo for “{slug}” yet
        </h1>
        <p className="mt-3 max-w-md font-normal text-muted-foreground">
          The component may exist in the library without a viewer demo. Browse
          the full showcase for every composition.
        </p>
        <Button className="mt-6" onClick={() => navigate("showcase")}>
          Open showcase
        </Button>
      </div>
    )
  }

  return (
    <ComponentView
      entry={entry}
      previous={previous}
      next={next}
      installCommand={`npx shadcn@latest add @kumi/${entry.slug}`}
      onNavigate={(slug) => navigate(`components/${slug}`)}
    />
  )
}

function NotFoundPage({ route }: { route: string }) {
  const sections = [
    { href: "#/", label: "Overview" },
    { href: "#/tokens", label: "Design tokens" },
    { href: "#/installation", label: "Installation" },
  ]

  return (
    <div className="py-16">
      <p className="text-micro">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mt-3 max-w-md font-normal text-muted-foreground">
        No page matches{" "}
        <span className="font-dotmatrix text-sm text-foreground">/{route}</span>.
        Check the address, or start from one of the sections below.
      </p>
      <nav aria-label="Available sections" className="mt-8">
        <p className="text-micro">Available sections</p>
        <ul className="mt-3 flex flex-col gap-2">
          {sections.map((section) => (
            <li key={section.href}>
              <a
                href={section.href}
                className="rounded-lg text-sm font-normal text-brand underline underline-offset-4 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {section.label}
              </a>
            </li>
          ))}
          {DEMOS.slice(0, 5).map((demo) => (
            <li key={demo.slug}>
              <a
                href={`#/components/${demo.slug}`}
                className="rounded-lg text-sm font-normal text-brand underline underline-offset-4 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {demo.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

function ShowcaseScreen() {
  return (
    <div>
      <Suspense
        fallback={
          <div className="flex min-h-svh items-center justify-center bg-background">
            <p className="font-dotmatrix text-xs text-muted-foreground">
              LOADING SHOWCASE…
            </p>
          </div>
        }
      >
        <Gallery />
      </Suspense>
      <Button
        variant="secondary"
        size="sm"
        className="fixed bottom-4 left-4 z-50"
        onClick={() => navigate("")}
      >
        <ChevronLeftIcon />
        Viewer
      </Button>
    </div>
  )
}

export default function Viewer() {
  const route = useRoute()
  const [commandOpen, setCommandOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const mainRef = useRef<HTMLElement | null>(null)
  const sheetRef = useRef<HTMLDivElement | null>(null)
  const scrimRef = useRef<HTMLDivElement | null>(null)
  const edgeRef = useRef<HTMLDivElement | null>(null)
  const navOpenRef = useRef(false)
  const navClosingRef = useRef(false)
  const isFirstRoute = useRef(true)

  /* Scroll memory per hash route: back/forward restores, a new entry
     starts at the top. Entries we visit are stamped in history.state so
     an arrival on a stamped entry is unambiguously a return. */
  const scrollMemory = useRef<Map<string, number>>(new Map())
  const currentRoute = useRef(route)

  useEffect(() => {
    navOpenRef.current = navOpen
    const sheet = sheetRef.current
    const scrim = scrimRef.current
    if (sheet) {
      sheet.style.transition = SHEET_TWEEN
      sheet.style.transform = navOpen
        ? "translate3d(0, 0, 0)"
        : "translate3d(-100%, 0, 0)"
    }
    if (scrim) {
      scrim.style.transition = SCRIM_TWEEN
      scrim.style.opacity = navOpen ? "1" : "0"
    }
  }, [navOpen])

  function paintSheet(offset: number, scrimOpacity: number, animate: boolean) {
    const sheet = sheetRef.current
    const scrim = scrimRef.current
    if (sheet) {
      sheet.style.transition = animate ? SHEET_TWEEN : "none"
      sheet.style.transform = `translate3d(${offset}px, 0, 0)`
    }
    if (scrim) {
      scrim.style.transition = animate ? SCRIM_TWEEN : "none"
      scrim.style.opacity = String(scrimOpacity)
    }
  }

  function openNav() {
    navClosingRef.current = false
    setNavOpen(true)
  }

  function closeNav() {
    navClosingRef.current = true
    setNavOpen(false)
    // The trigger is mobile-only; focusing it after a desktop resize would
    // throw focus away.
    if (window.matchMedia("(max-width: 767px)").matches) {
      document.getElementById("nav-trigger")?.focus({ preventScroll: true })
    }
  }

  useEffect(() => {
    const isFirst = isFirstRoute.current
    isFirstRoute.current = false
    currentRoute.current = route
    setNavOpen(false)
    navClosingRef.current = false

    if ("scrollRestoration" in history) history.scrollRestoration = "manual"

    // A destination entry carrying our stamp means back/forward, not a push.
    const returning =
      !isFirst &&
      (history.state as { kumiRoute?: string } | null)?.kumiRoute === route
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!isFirst) {
      if (!returning) window.scrollTo({ top: 0, behavior: "instant" })
      mainRef.current?.focus({ preventScroll: true })
    }

    // Stamp only after the decision — a fresh push arrives with null state.
    stampRouteState(route)

    if (!returning) return
    // AnimatePresence swaps pages in after the ~280ms exit; restore then.
    const timer = window.setTimeout(() => {
      window.scrollTo({
        top: scrollMemory.current.get(route) ?? 0,
        behavior: reduced ? "instant" : "smooth",
      })
    }, 320)
    return () => window.clearTimeout(timer)
  }, [route])

  useEffect(() => {
    const onScroll = () => {
      scrollMemory.current.set(currentRoute.current, window.scrollY)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setCommandOpen((open) => !open)
        return
      }
      const target = event.target as HTMLElement | null
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      if (
        event.key === "[" &&
        !typing &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault()
        navClosingRef.current = false
        setNavOpen(true)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  /* Edge swipe: a 24px strip below the header. A gesture only takes over
     once it reads as horizontal (|dx| > |dy| after 8px), so vertical
     scrolling keeps working. Touch listeners stay passive; the strip's
     touch-action is pan-y. */
  useEffect(() => {
    const edge = edgeRef.current
    if (!edge) return

    let start: { x: number; y: number; time: number } | null = null
    let axis: "x" | "y" | null = null
    let dx = 0
    let width = 0

    const onStart = (event: TouchEvent) => {
      if (event.touches.length !== 1 || navOpenRef.current) return
      const touch = event.touches[0]
      start = { x: touch.clientX, y: touch.clientY, time: performance.now() }
      axis = null
      dx = 0
      width =
        sheetRef.current?.getBoundingClientRect().width ??
        Math.min(320, window.innerWidth * 0.88)
    }

    const onMove = (event: TouchEvent) => {
      if (!start) return
      const touch = event.touches[0]
      dx = touch.clientX - start.x
      const dy = touch.clientY - start.y
      if (axis === null) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
        if (Math.abs(dx) <= Math.abs(dy)) {
          axis = "y"
          return
        }
        axis = "x"
      }
      if (axis !== "x") return
      paintSheet(
        Math.max(-width, Math.min(0, -width + dx)),
        Math.max(0, Math.min(1, dx / width)),
        false,
      )
    }

    const onEnd = () => {
      if (axis !== "x" || !start) {
        start = null
        axis = null
        return
      }
      const elapsed = Math.max(1, performance.now() - start.time)
      if (dx > SWIPE_COMMIT || dx / elapsed > SWIPE_VELOCITY) {
        setNavOpen(true)
        paintSheet(0, 1, true)
      } else {
        paintSheet(-width, 0, true)
      }
      start = null
      axis = null
      dx = 0
    }

    const options: AddEventListenerOptions = { passive: true }
    edge.addEventListener("touchstart", onStart, options)
    edge.addEventListener("touchmove", onMove, options)
    edge.addEventListener("touchend", onEnd, options)
    edge.addEventListener("touchcancel", onEnd, options)
    return () => {
      edge.removeEventListener("touchstart", onStart)
      edge.removeEventListener("touchmove", onMove)
      edge.removeEventListener("touchend", onEnd)
      edge.removeEventListener("touchcancel", onEnd)
    }
    // paintSheet only reads refs, so the mount-time closure stays valid.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* Swipe left on the open sheet closes it; vertical intent is left to
     the nav list's own scrolling. */
  useEffect(() => {
    const sheet = sheetRef.current
    if (!sheet) return

    let start: { x: number; y: number; time: number } | null = null
    let axis: "x" | "y" | null = null
    let dx = 0
    let width = 0

    const onStart = (event: TouchEvent) => {
      if (!navOpenRef.current || event.touches.length !== 1) return
      const touch = event.touches[0]
      start = { x: touch.clientX, y: touch.clientY, time: performance.now() }
      axis = null
      dx = 0
      width = sheet.getBoundingClientRect().width
    }

    const onMove = (event: TouchEvent) => {
      if (!start) return
      const touch = event.touches[0]
      dx = touch.clientX - start.x
      const dy = touch.clientY - start.y
      if (axis === null) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
        if (Math.abs(dx) <= Math.abs(dy)) {
          axis = "y"
          return
        }
        axis = "x"
      }
      if (axis !== "x") return
      const offset = Math.max(-width, Math.min(0, dx))
      paintSheet(offset, 1 + offset / width, false)
    }

    const onEnd = () => {
      if (axis !== "x" || !start) {
        start = null
        axis = null
        return
      }
      const elapsed = Math.max(1, performance.now() - start.time)
      if (dx < -SWIPE_COMMIT || dx / elapsed < -SWIPE_VELOCITY) {
        navClosingRef.current = true
        setNavOpen(false)
        if (window.matchMedia("(max-width: 767px)").matches) {
          document.getElementById("nav-trigger")?.focus({ preventScroll: true })
        }
      } else {
        paintSheet(0, 1, true)
      }
      start = null
      axis = null
      dx = 0
    }

    const options: AddEventListenerOptions = { passive: true }
    sheet.addEventListener("touchstart", onStart, options)
    sheet.addEventListener("touchmove", onMove, options)
    sheet.addEventListener("touchend", onEnd, options)
    sheet.addEventListener("touchcancel", onEnd, options)
    return () => {
      sheet.removeEventListener("touchstart", onStart)
      sheet.removeEventListener("touchmove", onMove)
      sheet.removeEventListener("touchend", onEnd)
      sheet.removeEventListener("touchcancel", onEnd)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Sheet behaviour: lock page scroll, trap Tab, close on Escape, and
  // close if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    if (!navOpen) return
    const dialog = sheetRef.current
    if (!dialog) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const focusables = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null)

    ;(dialog.querySelector<HTMLElement>("[data-autofocus]") ??
      focusables()[0])?.focus({ preventScroll: true })

    const onKeyDown = (event: KeyboardEvent) => {
      if (navClosingRef.current) return
      if (event.key === "Escape") {
        event.preventDefault()
        event.stopPropagation()
        closeNav()
        return
      }
      if (event.key !== "Tab") return
      const items = focusables()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    const desktop = window.matchMedia("(min-width: 768px)")
    const onViewportChange = () => {
      if (desktop.matches) closeNav()
    }

    document.addEventListener("keydown", onKeyDown, true)
    desktop.addEventListener("change", onViewportChange)
    return () => {
      document.removeEventListener("keydown", onKeyDown, true)
      desktop.removeEventListener("change", onViewportChange)
      document.body.style.overflow = previousOverflow
    }
    // closeNav only touches refs and setters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navOpen])

  if (route === "showcase") {
    return <ShowcaseScreen />
  }

  const page = route.startsWith("components/") ? (
    <ComponentPage slug={route.replace("components/", "")} />
  ) : route === "docs" ? (
    <DocsIndex />
  ) : route.startsWith("docs/") ? (
    <MdxDoc slug={route.replace("docs/", "")} />
  ) : route === "tokens" ? (
    <Tokens />
  ) : route === "installation" ? (
    <Installation />
  ) : route === "theming" ? (
    <Theming />
  ) : route === "create" ? (
    <Create />
  ) : route === "agents" ? (
    <AgentGallery />
  ) : route === "" ? (
    <Overview />
  ) : (
    <NotFoundPage route={route} />
  )

  function go(id: string) {
    navigate(id)
    setNavOpen(false)
  }

  return (
    <div
      id="main"
      className="relative min-h-svh overflow-x-clip bg-background font-normal text-foreground"
    >
      <a
        href="#main"
        onClick={(event) => {
          // "#main" would rewrite the hash and route to the 404 view;
          // move focus to the landmark programmatically instead.
          event.preventDefault()
          mainRef.current?.focus()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-card focus:px-4 focus:text-sm focus:font-normal focus:text-foreground focus:shadow-[var(--shadow-modal)] focus:ring-3 focus:ring-ring/50 focus:outline-none"
      >
        Skip to content
      </a>
      <span aria-live="polite" className="sr-only">
        {routeTitle(route)}
      </span>

      <div className="mx-auto flex w-full max-w-[1440px]">
        <aside className="sticky top-0 hidden h-svh w-64 shrink-0 md:block">
          <SidebarNav
            route={route}
            onNavigate={go}
            onOpenSearch={() => setCommandOpen(true)}
          />
        </aside>

        <div className="min-w-0 flex-1">
          <Header
            route={route}
            navOpen={navOpen}
            onOpenNav={openNav}
            onOpenSearch={() => setCommandOpen(true)}
            onNavigate={go}
          />
          <main
            ref={mainRef}
            tabIndex={-1}
            className={cn(
              "mx-auto w-full px-5 pt-10 pb-24 outline-none sm:px-10 lg:px-14",
              route.startsWith("components/") ? "max-w-none" : "max-w-4xl",
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={route}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {page}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Edge-swipe strip: 24px, below the header so the menu trigger stays
          tappable. pan-y leaves vertical scrolling to the browser. */}
      <div
        ref={edgeRef}
        aria-hidden
        className="fixed top-14 bottom-0 left-0 z-30 md:hidden"
        style={{ width: SWIPE_EDGE, touchAction: "pan-y" }}
      />

      {/* Scrim + sheet stay mounted so a finger drag can drive them frame by
          frame. inert + aria-hidden keep the closed drawer out of the tab
          order and the accessibility tree. */}
      <div
        ref={scrimRef}
        aria-hidden
        onClick={closeNav}
        style={SCRIM_CLOSED_STYLE}
        className={cn(
          "fixed inset-0 z-40 bg-overlay md:hidden",
          navOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      />
      <div
        ref={sheetRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal={navOpen ? true : undefined}
        aria-label="Site navigation"
        aria-hidden={!navOpen}
        inert={!navOpen}
        style={SHEET_CLOSED_STYLE}
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[min(20rem,88vw)] flex-col bg-background shadow-[var(--shadow-modal)] md:hidden",
          navOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <SidebarNav
          variant="sheet"
          active={navOpen}
          route={route}
          onNavigate={go}
          onClose={closeNav}
          onOpenSearch={() => {
            setNavOpen(false)
            setCommandOpen(true)
          }}
        />
      </div>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <Toaster />
    </div>
  )
}
