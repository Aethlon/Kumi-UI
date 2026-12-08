import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { MagnifyingGlass, Moon, Star, Sun } from "@phosphor-icons/react"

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
  PanelLeftOpenIcon,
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
}: {
  label: string
  items: NavItem[]
  route: string
  onNavigate: (id: string) => void
  expanded: boolean
  onToggle: () => void
  favorites: ReadonlySet<string>
  onToggleFavorite: (id: string) => void
}) {
  const bodyId = `nav-group-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={bodyId}
        className="flex w-full items-center gap-1.5 rounded-md px-2 pb-1.5 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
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
}: {
  route: string
  onNavigate: (id: string) => void
  onOpenSearch: () => void
}) {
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
  }, [route])

  // "/" focuses the sidebar filter unless the user is already typing.
  useEffect(() => {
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
  }, [])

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
      <div className="flex shrink-0 flex-col gap-4 px-3 pt-4 pb-3">
        <button
          type="button"
          onClick={() => onNavigate("")}
          className="flex items-center gap-2.5 rounded-lg px-1.5 py-1 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-foreground font-dotmatrix text-xs text-background">
            k
          </span>
          <span>
            <span className="block text-sm leading-none font-normal text-foreground">
              kumi<span className="text-brand">.</span>
            </span>
            <span className="mt-1 block font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
              UI · MIT
            </span>
          </span>
        </button>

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
            className="pr-8 pl-8"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear filter"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-1.5 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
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
          className="justify-between text-muted-foreground"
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
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-4"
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
            />
          ))}
          {searching && resultCount === 0 && (
            <p className="px-2 text-sm font-normal text-muted-foreground">
              {`No results for “${query.trim()}”`}
            </p>
          )}
        </nav>
      </div>

      <div className="shrink-0 px-3 pb-4">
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

function Header({
  route,
  onOpenNav,
  onOpenSearch,
}: {
  route: string
  onOpenNav: () => void
  onOpenSearch: () => void
}) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"

  const crumbs =
    route === ""
      ? ["Overview"]
      : route === "docs"
        ? ["Docs"]
        : route.startsWith("docs/")
          ? ["Docs", routeTitle(route)]
          : route === "tokens"
            ? ["Design tokens"]
            : route === "showcase"
              ? ["Full showcase"]
              : [
              "Components",
              DEMO_BY_SLUG.get(route.replace("components/", ""))?.title ??
                route.replace("components/", ""),
            ]

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-2 bg-background px-5 sm:px-8">
      <Button
        variant="ghost"
        size="icon-sm"
        className="md:hidden"
        onClick={onOpenNav}
        aria-label="Open navigation"
      >
        <PanelLeftOpenIcon />
      </Button>
      <div className="flex min-w-0 items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        {crumbs.map((crumb, index) => (
          <span key={crumb} className="flex min-w-0 items-center gap-1.5">
            {index > 0 && <span className="text-muted-foreground/50">/</span>}
            <span
              className={cn(
                "truncate",
                index === crumbs.length - 1 && "text-foreground",
              )}
            >
              {crumb}
            </span>
          </span>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          onClick={onOpenSearch}
          className="hidden w-44 justify-between text-muted-foreground sm:flex"
        >
          <span className="flex items-center gap-2">
            <SearchIcon />
            Search
          </span>
          <Kbd>⌘K</Kbd>
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onOpenSearch}
          className="sm:hidden"
          aria-label="Search components"
        >
          <SearchIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        >
          {isDark ? <Sun weight="light" /> : <Moon weight="light" />}
        </Button>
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
  const isFirstRoute = useRef(true)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    // Move focus to the page landmark on navigation instead of dropping
    // it on <body> when the triggering nav control unmounts (e.g. the
    // mobile drawer). Skipped on first load so deep links keep focus.
    if (isFirstRoute.current) {
      isFirstRoute.current = false
      return
    }
    mainRef.current?.focus({ preventScroll: true })
  }, [route])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setCommandOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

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
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:shadow-[var(--shadow-modal)] focus:text-foreground"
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
            onOpenNav={() => setNavOpen(true)}
            onOpenSearch={() => setCommandOpen(true)}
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

      {navOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="s02-overlay-in absolute inset-0 bg-overlay"
            onClick={() => setNavOpen(false)}
            aria-hidden
          />
          <div className="s02-pop-in absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-background shadow-[var(--shadow-modal)]">
            <div className="flex justify-end px-3 pt-3">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setNavOpen(false)}
                aria-label="Close navigation"
              >
                <XIcon />
              </Button>
            </div>
            <div className="min-h-0 flex-1">
              <SidebarNav
                route={route}
                onNavigate={go}
                onOpenSearch={() => {
                  setNavOpen(false)
                  setCommandOpen(true)
                }}
              />
            </div>
          </div>
        </div>
      )}

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <Toaster />
    </div>
  )
}
