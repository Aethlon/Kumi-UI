import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type TouchEvent as ReactTouchEvent,
} from "react"
import { AnimatePresence, motion } from "motion/react"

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
  CommandShortcut,
} from "@kumi/ui/command"
import { Kbd } from "@kumi/ui/kbd"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@kumi/ui/dropdown-menu"
import { Toaster } from "@kumi/ui/toast"
import {
  ChevronDownIcon,
  SearchIcon,
  XIcon,
  BookOpenIcon as BookOpen,
  BrainIcon as Brain,
  ChatsCircleIcon as ChatsCircle,
  CodeIcon as Code,
  CompassIcon as Compass,
  CubeIcon as Cube,
  GithubLogoIcon as GithubLogo,
  HouseIcon as House,
  PlainListIcon as List,
  SearchIcon as MagnifyingGlass,
  MoonIcon as Moon,
  PackageIcon as Package,
  PaletteIcon as Palette,
  PaperPlaneTiltIcon as PaperPlaneTilt,
  RobotIcon as Robot,
  PanelLeftCloseIcon as SidebarSimple,
  SlidersHorizontalIcon as SlidersHorizontal,
  SparkleIcon as Sparkle,
  LayoutGridIcon as SquaresFour,
  LayersIcon as Stack,
  StarIcon as Star,
  SunIcon as Sun,
  TableIcon as Table,
} from "@kumi/icons"
import { useTheme } from "@kumi/ui/theme"
import { cn } from "@kumi/utils"

import { NEW_COMPONENT_SLUGS } from "./catalog"
import { DEMO_BY_SLUG, DEMOS, NEW_DEMOS, demosByCategory, demosByNewGroup } from "./demos"
import { navigate, parseHash, useRoute } from "./route"
import { ComponentView } from "./ComponentView"
import { PipeTableFix } from "./ComponentDocs"
import { Installation } from "./pages/Installation"
import { Overview } from "./pages/Overview"
import { Theming } from "./pages/Theming"
import { Create } from "./pages/Create"
import { AgentGallery } from "./pages/AgentGallery"
import { Skills } from "./pages/Skills"
import { Changelog } from "./pages/Changelog"
import { Tokens } from "./pages/Tokens"
import { DocsIndex } from "./pages/DocsIndex"
import { MdxDoc } from "./pages/MdxDoc"
import { ComponentsBrowse } from "./pages/ComponentsBrowse"
import { PagesBrowse } from "./pages/PagesBrowse"
import { PageView } from "./pages/PageView"
import { PAGES_CATALOG, PAGE_FAMILIES } from "./pagesCatalog"
import { LandingNavbar } from "./pages/landing/LandingNavbar"

interface NavItem {
  id: string
  label: string
  isNew?: boolean
  /** Curated Text reveal membership: renders the small motion glyph. */
  textReveal?: boolean
}

const PAGES: NavItem[] = [
  { id: "", label: "Overview" },
  { id: "components", label: "Components" },
  { id: "pages", label: "Pages" },
  { id: "tokens", label: "Design tokens" },
  { id: "installation", label: "Installation" },
  { id: "theming", label: "Theming" },
  { id: "docs", label: "Docs" },
  { id: "create", label: "Theme generator" },
  { id: "agents", label: "Agent gallery" },
  { id: "skills", label: "Skills" },
  { id: "changelog", label: "Changelog" },
]

/* Destinations for the header's section switcher. */
const SECTIONS: NavItem[] = [
  { id: "components", label: "Components" },
  { id: "pages", label: "Pages" },
  { id: "tokens", label: "Design tokens" },
  { id: "theming", label: "Theming" },
  { id: "create", label: "Theme generator" },
  { id: "agents", label: "Agent gallery" },
  { id: "skills", label: "Skills" },
  { id: "changelog", label: "Changelog" },
  { id: "docs", label: "Docs" },
  { id: "installation", label: "Installation" },
]

/* Curated text-motion group, in reading order. This is their single home
   in the All scope: the family groups below filter these slugs out (see
   componentGroups), while search/favorites/collapse treat the group like
   any other. The New scope is untouched. */
const TEXT_REVEAL_SLUGS = [
  "blur-text",
  "text-scramble",
  "streaming-text",
  "count-up",
  "marquee",
  "text-stack",
  "word-cloud",
  "typing-bubble",
  "thinking-loader",
  "thinking-bubble",
  "streaming-cursor",
  "streaming-code",
  "streaming-table",
  "partial-message",
  "reading-indicator",
]

const NAV_COLLAPSED_KEY = "kumi-nav-collapsed-v2"
const NAV_FAVORITES_KEY = "kumi-favorites"

/* Edge-drawer gesture. The strip is 24px wide, opened by a mostly
   horizontal drag past 64px or 0.35px/ms; vertical motion is left to the
   browser (pan-y), never hijacked. */
const SWIPE_EDGE = 24
const SWIPE_COMMIT = 64
const SWIPE_VELOCITY = 0.35
/* The scrim + sheet exist in the DOM only while open, dragging, settling,
   or closing (250ms exit then unmount), so releasing a drag always settles
   deterministically: open -> no inline transform, closed -> unmounted.
   There is no mounted-but-off-screen state for an interrupted gesture to
   strand, and no closed panel whose shadow can bleed into the page. The
   250ms matches --duration-micro, the token behind these tweens. */
const SHEET_MS = 250
const SHEET_SETTLE_TWEEN = `transform ${SHEET_MS}ms var(--ease-smooth)`
const SHEET_EXIT_TWEEN = `transform ${SHEET_MS}ms var(--ease-exit)`
const SCRIM_SETTLE_TWEEN = `opacity ${SHEET_MS}ms var(--ease-smooth)`
const SCRIM_EXIT_TWEEN = `opacity ${SHEET_MS}ms var(--ease-exit)`

/* Panel width in px (w-[min(20rem,88vw)]) for drag maths before the sheet
   is mounted — an edge drag starts with nothing in the DOM to measure. */
function sheetWidthPx(): number {
  const rootPx = Number.parseFloat(
    window.getComputedStyle(document.documentElement).fontSize,
  )
  const remPx = Number.isFinite(rootPx) && rootPx > 0 ? rootPx : 16
  return Math.min(20 * remPx, window.innerWidth * 0.88)
}

function loadCollapsed(): Record<string, boolean> | null {
  try {
    const raw = localStorage.getItem(NAV_COLLAPSED_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null
    }
    return Object.fromEntries(
      Object.entries(parsed as Record<string, unknown>).filter(
        (entry): entry is [string, boolean] => typeof entry[1] === "boolean",
      ),
    )
  } catch {
    return null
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
  duplicate = false,
  idPrefix,
}: {
  label: string
  items: NavItem[]
  route: string
  onNavigate: (id: string) => void
  expanded: boolean
  /* Stable identity (SidebarNav's toggleGroup useCallback): an inline
     per-group closure here defeated MemoNavGroup on every keystroke. */
  onToggle: (label: string) => void
  favorites: ReadonlySet<string>
  onToggleFavorite: (id: string) => void
  /** Sheet variant: 44px rows for touch, no hover-only affordances. */
  touch?: boolean
  /** Favorites repeats items owned by a primary group: it keeps the
      visual active treatment but only the primary copy carries
      aria-current="page". (Text reveal is a primary group, not a shelf.) */
  duplicate?: boolean
  /** Keeps the two mounted nav copies (sidebar + sheet) from sharing DOM ids. */
  idPrefix: string
}) {
  const bodyId = `${idPrefix}-nav-group-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
  const newCount = items.reduce((sum, item) => sum + (item.isNew ? 1 : 0), 0)

  return (
    <div>
      <button
        type="button"
        onClick={() => onToggle(label)}
        aria-expanded={expanded}
        aria-controls={bodyId}
        className={cn(
          "flex w-full items-center gap-1.5 rounded-md px-2 py-1 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/50 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
          touch ? "min-h-11" : "mb-1",
        )}
      >
        <ChevronDownIcon
          aria-hidden
          className={cn(
            "size-3.5 shrink-0 text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
            expanded ? "rotate-0" : "-rotate-90",
          )}
        />
        <span className="text-micro flex-1 truncate text-left">{label}</span>
        {newCount > 0 && newCount < items.length ? (
          <span className="font-dotmatrix text-[0.58rem] tracking-wider text-rx-sky tabular-nums">
            +{newCount}
          </span>
        ) : null}
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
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
          {/* Collapsed groups unmount their rows entirely: the open group
              animates, the ~1,200 hidden rows cost no DOM or layout. */}
          {expanded ? (
          <ul className="flex flex-col gap-0.5 pl-0.5">
            {items.map((item) => {
              const active =
                route === item.id ||
                (item.id === "docs" && route.startsWith("docs/")) ||
                (item.id === "pages" && route.startsWith("pages/"))
              const favorite = favorites.has(item.id)
              return (
                <li key={item.id} className="group/navitem relative">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={active && !duplicate ? "page" : undefined}
                    className={cn(
                      "group relative flex w-full items-center gap-2 rounded-lg py-1.5 pr-8 pl-3 text-left text-sm outline-none transition-all duration-[var(--duration-layout)] ease-[var(--ease-smooth)] hover:translate-x-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                      touch && "min-h-11 py-2.5",
                      active
                        ? "bg-muted/80 font-normal text-foreground shadow-[var(--shadow-surface)]"
                        : "font-normal text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                    )}
                  >
                    {/* Active bar: 2px brand rule that eases in on selection
                        (and on hover for inactive rows); the token layer
                        collapses the transition under reduced motion. */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-1/2 left-0 h-5 w-[2px] -translate-y-1/2 rounded-full bg-brand opacity-0 transition-[opacity,transform] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:scale-y-100 group-hover:opacity-60 motion-reduce:transition-none",
                        active ? "scale-y-100 opacity-100" : "scale-y-50",
                      )}
                    />
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {item.textReveal ? (
                      <Sparkle
                        aria-hidden
                        size={12}
                        weight="light"
                        className="shrink-0 text-muted-foreground"
                      />
                    ) : null}
                    {item.isNew ? (
                      <span
                        title="New component"
                        className="size-1.5 shrink-0 rounded-full bg-rx-sky/90"
                        aria-hidden
                      />
                    ) : null}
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
                        ? "text-rx-amber opacity-100"
                        : touch
                          ? "text-muted-foreground opacity-60 hover:text-foreground focus-visible:opacity-100"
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
          ) : null}
        </div>
      </div>
    </div>
  )
}

/* Memoized so a filter keystroke re-renders only groups whose items,
   route, or favorites actually changed — not all twelve families. */
const MemoNavGroup = memo(NavGroup)

function SidebarNav({
  route,
  onNavigate,
  variant = "sidebar",
  onClose,
  active = true,
}: {
  route: string
  onNavigate: (id: string) => void
  /** "sheet" is the mobile drawer: bigger targets, close affordance. */
  variant?: "sidebar" | "sheet"
  onClose?: () => void
  /** False while the sheet is being dragged in or is closing out. */
  active?: boolean
}) {
  const inSheet = variant === "sheet"
  const groups = useMemo(() => demosByCategory(), [])
  /* On a Pages route the sidebar shows pages, not the component catalog. */
  const onPagesRoute = route === "pages" || route.startsWith("pages/")
  const [query, setQuery] = useState("")
  /* Filtering runs off the debounced query (~120ms): typing stays instant
     and the nav recomputes once per pause, not per keystroke. */
  const [debouncedQuery, setDebouncedQuery] = useState("")
  const [scope, setScope] = useState<"all" | "new">("all")
  /* Favorites hydrate from localStorage on idle (below), not at first
     paint — a storage read + JSON parse must never block the sidebar. */
  const [favorites, setFavorites] = useState<string[]>([])
  const searchRef = useRef<HTMLInputElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)

  /* One calm index in reading order: the guide, then page families, then
     component families. The browse links ("Components", "Pages") live once
     in Getting started — no second Pages group restating them. */
  /* All index computations are memoized module-static derivations: they
     run once, and their stable identities let memoized groups skip
     re-renders on filter keystrokes. */
  const guideGroup = useMemo<{ label: string; items: NavItem[] }>(
    () => ({ label: "Getting started", items: PAGES }),
    [],
  )
  /* Curated shelf directly after Getting started (before the Pages/Auth
     families): same NavItem shape, so collapse, search and favorites all
     treat it as an ordinary group. isNew comes from the catalog set, so
     the dot only ever marks genuinely new components. */
  const textRevealGroup = useMemo<{ label: string; items: NavItem[] }>(
    () => ({
      label: "Text reveal",
      items: TEXT_REVEAL_SLUGS.flatMap((slug) => {
        const demo = DEMO_BY_SLUG.get(slug)
        return demo
          ? [
              {
                id: `components/${slug}`,
                label: demo.title,
                isNew: NEW_COMPONENT_SLUGS.has(slug),
                textReveal: true,
              },
            ]
          : []
      }),
    }),
    [],
  )
  const pageFamilyGroups = useMemo<{ label: string; items: NavItem[] }[]>(
    () =>
      PAGE_FAMILIES.map((family) => ({
        label: family,
        items: PAGES_CATALOG.filter((page) => page.family === family).map(
          (page) => ({
            id: `pages/${page.slug}`,
            label: page.title,
          }),
        ),
      })),
    [],
  )
  const componentGroups = useMemo<{ label: string; items: NavItem[] }[]>(
    () => {
      /* Text reveal is the single home for its slugs in the All scope:
         family groups exclude them so no component renders twice. */
      const textRevealSlugs = new Set(TEXT_REVEAL_SLUGS)
      return groups
        .map((group) => ({
          label: group.category,
          items: group.demos
            .filter((demo) => !textRevealSlugs.has(demo.slug))
            .map((demo) => ({
              id: `components/${demo.slug}`,
              label: demo.title,
              isNew: NEW_COMPONENT_SLUGS.has(demo.slug),
            })),
        }))
        .filter((group) => group.items.length > 0)
    },
    [groups],
  )
  const staticGroups = useMemo(
    () => [guideGroup, textRevealGroup, ...pageFamilyGroups, ...componentGroups],
    [guideGroup, textRevealGroup, pageFamilyGroups, componentGroups],
  )
  const pageGroups = useMemo(
    () => [guideGroup, ...pageFamilyGroups],
    [guideGroup, pageFamilyGroups],
  )

  const newGroups = useMemo<{ label: string; items: NavItem[] }[]>(
    () =>
      demosByNewGroup().map((group) => ({
        label: group.label,
        items: group.demos.map((demo) => ({
          id: `components/${demo.slug}`,
          label: demo.title,
          isNew: true,
        })),
      })),
    [],
  )

  /* First paint uses the first-visit layout (Getting started + the active
     route's family open, the rest collapsed); saved collapsed/favorites
     state hydrates on idle below and replaces it without blocking paint. */
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    for (const group of staticGroups) {
      if (group.label === "Getting started") continue
      const containsRoute = group.items.some((item) => item.id === route)
      if (!containsRoute) initial[group.label] = true
    }
    return initial
  })
  const [navStorageReady, setNavStorageReady] = useState(false)

  useEffect(() => {
    const applySaved = () => {
      const savedCollapsed = loadCollapsed()
      if (savedCollapsed) setCollapsed(savedCollapsed)
      const savedFavorites = loadFavorites()
      if (savedFavorites.length > 0) setFavorites(savedFavorites)
      setNavStorageReady(true)
    }
    const idleWindow = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (idleWindow.requestIdleCallback) {
      const id = idleWindow.requestIdleCallback(applySaved, { timeout: 300 })
      return () => idleWindow.cancelIdleCallback?.(id)
    }
    const timer = window.setTimeout(applySaved, 0)
    return () => window.clearTimeout(timer)
  }, [])

  const labelById = useMemo(
    () =>
      new Map(
        staticGroups.flatMap((group) => group.items).map((item) => [item.id, item]),
      ),
    [staticGroups],
  )
  const favoriteItems = useMemo<NavItem[]>(
    () =>
      favorites.flatMap((id) => {
        const item = labelById.get(id)
        return item ? [item] : []
      }),
    [favorites, labelById],
  )
  /* The All/New scope only ever filters components; on a Pages route the
     toggle is hidden and the page index always shows. */
  const effectiveScope = onPagesRoute ? "all" : scope
  const allGroups = useMemo<{ label: string; items: NavItem[] }[]>(
    () =>
      effectiveScope === "new"
        ? newGroups
        : [
            ...(favoriteItems.length > 0
              ? [{ label: "Favorites", items: favoriteItems }]
              : []),
            ...(onPagesRoute ? pageGroups : staticGroups),
          ],
    [
      effectiveScope,
      newGroups,
      favoriteItems,
      onPagesRoute,
      pageGroups,
      staticGroups,
    ],
  )

  const searching = debouncedQuery.trim().length > 0
  const normalizedQuery = debouncedQuery.trim().toLowerCase()
  /* Search scans the whole index regardless of route or scope, so one
     filter field always finds any destination. Memoized so an unrelated
     re-render (route/favorites/keystroke that has not debounced yet) does
     not hand visibleGroups a fresh source array every time. */
  const sourceGroups = useMemo(
    () =>
      searching
        ? [
            ...(favoriteItems.length > 0
              ? [{ label: "Favorites", items: favoriteItems }]
              : []),
            ...staticGroups,
          ]
        : allGroups,
    [searching, favoriteItems, staticGroups, allGroups],
  )
  const visibleGroups = useMemo(() => {
    const matches = (item: NavItem) =>
      item.label.toLowerCase().includes(normalizedQuery) ||
      item.id.toLowerCase().includes(normalizedQuery)
    return sourceGroups
      .map((group) => ({
        ...group,
        items: searching ? group.items.filter(matches) : group.items,
      }))
      .filter((group) => group.items.length > 0)
  }, [sourceGroups, searching, normalizedQuery])
  const resultCount = useMemo(
    () =>
      searching
        ? new Set(
            staticGroups
              .flatMap((group) => group.items)
              .filter(
                (item) =>
                  item.label.toLowerCase().includes(normalizedQuery) ||
                  item.id.toLowerCase().includes(normalizedQuery),
              )
              .map((item) => item.id),
          ).size
        : 0,
    [searching, staticGroups, normalizedQuery],
  )
  const favoriteSet = useMemo(() => new Set(favorites), [favorites])

  /* Persist only after idle hydration, so first-paint defaults can never
     overwrite the saved state before it has been read. */
  useEffect(() => {
    if (!navStorageReady) return
    try {
      localStorage.setItem(NAV_COLLAPSED_KEY, JSON.stringify(collapsed))
    } catch {
      /* storage unavailable */
    }
  }, [collapsed, navStorageReady])

  useEffect(() => {
    if (!navStorageReady) return
    try {
      localStorage.setItem(NAV_FAVORITES_KEY, JSON.stringify(favorites))
    } catch {
      /* storage unavailable */
    }
  }, [favorites, navStorageReady])

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), 120)
    return () => window.clearTimeout(timer)
  }, [query])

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

  // Reset sidebar scroll position when switching between All and New views.
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [scope])

  // Center the active item in the scrolling sidebar whenever the route
  // changes and whenever this nav (re)opens — the mobile sheet flipping
  // `active` false -> true re-runs this effect, so the drawer no longer
  // opens with the current component stranded at the very bottom. The
  // double rAF lets the route effect above expand the active group
  // (collapsed groups unmount their rows) before we look for the item.
  // Smooth unless the user prefers reduced motion, in which case it jumps.
  useEffect(() => {
    if (!active) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let innerFrame = 0
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => {
        scrollRef.current
          ?.querySelector('[aria-current="page"]')
          ?.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" })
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

  const toggleGroup = useCallback((label: string) => {
    setCollapsed((prev) => {
      const next = { ...prev }
      if (next[label]) {
        delete next[label]
      } else {
        next[label] = true
      }
      return next
    })
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id],
    )
  }, [])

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
              "flex min-w-0 items-center rounded-lg px-1.5 py-1 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              inSheet && "min-h-11",
            )}
          >
            <span className="min-w-0">
              <span className="block text-base leading-none font-normal tracking-tight text-foreground">
                kumi<span className="text-brand">.</span>
              </span>
              <span className="mt-1.5 block font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                {DEMOS.length} COMPONENTS · MIT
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
              if (event.key === "Escape") {
                setQuery("")
                setDebouncedQuery("")
              }
            }}
            placeholder="Filter components…"
            aria-label="Filter navigation"
            className={cn("pr-8 pl-8", inSheet && "h-11 pr-11")}
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear filter"
              onClick={() => {
                setQuery("")
                setDebouncedQuery("")
              }}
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
        {/* One search field only: this filter. The header search button and
            ⌘K still open the command palette from anywhere. */}
        {!searching && !onPagesRoute ? (
          <div
            role="tablist"
            aria-label="Component scope"
            className="grid grid-cols-2 gap-1 rounded-lg border border-border/35 bg-muted/40 p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={scope === "all"}
              onClick={() => setScope("all")}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-md px-2 py-1 font-dotmatrix text-[0.65rem] uppercase transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                inSheet && "min-h-9",
                scope === "all"
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span>All</span>
              <span className="text-muted-foreground tabular-nums">{DEMOS.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === "new"}
              onClick={() => setScope("new")}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-md px-2 py-1 font-dotmatrix text-[0.65rem] uppercase transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                inSheet && "min-h-9",
                scope === "new"
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="size-1.5 rounded-full bg-rx-sky" aria-hidden />
              <span>New</span>
              <span className="text-rx-sky tabular-nums">{NEW_DEMOS.length}</span>
            </button>
          </div>
        ) : null}
        </div>
      </div>

      <div
        ref={scrollRef}
        className={cn(
          "min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4",
          inSheet ? "px-4" : "px-3",
        )}
      >
        <nav className="flex flex-col gap-3.5">
          {visibleGroups.map((group) => (
            <MemoNavGroup
              key={group.label}
              label={group.label}
              items={group.items}
              route={route}
              onNavigate={onNavigate}
              expanded={searching || !collapsed[group.label]}
              onToggle={toggleGroup}
              favorites={favoriteSet}
              onToggleFavorite={toggleFavorite}
              duplicate={group.label === "Favorites"}
              touch={inSheet}
              idPrefix={inSheet ? "sheet" : "sidebar"}
            />
          ))}
          {searching && resultCount === 0 && (
            <p className="px-2 text-sm font-normal text-muted-foreground">
              {`No results for “${debouncedQuery.trim()}”`}
            </p>
          )}
          {!searching && visibleGroups.length === 0 && effectiveScope === "new" && (
            <div className="flex flex-col gap-2 px-2 pt-2">
              <p className="text-xs leading-relaxed font-normal text-muted-foreground">
                No new components loaded in the current index yet. Refresh or switch back to all components.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setScope("all")}
              >
                Show all ({DEMOS.length})
              </Button>
            </div>
          )}
        </nav>
      </div>

      {/* Counts live once, in the brand row. The sheet keeps only its
          gesture hint; the desktop column ends with the nav itself. */}
      {inSheet ? (
        <div className="shrink-0 border-t border-border/40 px-4 pt-3 pb-4">
          <p className="px-1.5 font-dotmatrix text-[0.6rem] leading-relaxed text-muted-foreground">
            {"[ open · Esc close · swipe ← to close ]"}
          </p>
        </div>
      ) : null}
    </div>
  )
}

function routeTitle(route: string) {
  const { path, segments } = parseHash(route)
  if (path === "") return "Overview"
  if (segments[0] === "components") {
    if (!segments[1]) return "Components"
    return DEMO_BY_SLUG.get(segments[1])?.title ?? "Component not found"
  }
  if (segments[0] === "docs") {
    const slug = (segments[1] ?? "").replace(/-/g, " ")
    return slug ? `${slug.charAt(0).toUpperCase()}${slug.slice(1)} guide` : "Docs"
  }
  if (segments[0] === "pages") {
    if (!segments[1]) return "Pages"
    return PAGES_CATALOG.find((page) => page.slug === segments[1])?.title ?? "Page not found"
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
    case "skills":
      return "Skills"
    case "changelog":
      return "Changelog"
    case "showcase":
      return "Components"
    default:
      return "Page not found"
  }
}

/* Stamp the current history entry so a later arrival on it can be read as
   back/forward (internal pushes start with a null state). */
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
    if (!segments[1]) {
      return { title: "Components", section: "Components" }
    }
    return {
      title: DEMO_BY_SLUG.get(segments[1])?.title ?? "Component not found",
      section: "Components",
      parent: { label: "Components", route: "components" },
    }
  }
  if (path === "showcase") {
    return { title: "Components", section: "Components" }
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
  if (segments[0] === "pages") {
    return segments[1]
      ? {
          title: routeTitle(route),
          section: "Pages",
          parent: { label: "Pages", route: "pages" },
        }
      : { title: "Pages", section: "Pages" }
  }
  return { title: routeTitle(route), section: "Getting started" }
}

function Header({
  route,
  navOpen,
  navCollapsed,
  onToggleNav,
  onOpenNav,
  onOpenSearch,
  onNavigate,
}: {
  route: string
  navOpen: boolean
  navCollapsed: boolean
  onToggleNav: () => void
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
      : route === "components" || route === "showcase"
        ? ["Components"]
        : route.startsWith("components/")
          ? ["Components", context.title]
          : route.startsWith("docs/")
            ? ["Docs", context.title]
            : [context.title]

  const activeSection = SECTIONS.find(
    (section) => route === section.id || route.startsWith(`${section.id}/`),
  )?.id

  /* Primary-nav destinations, in reading order. */
  const primaryNav = [
    { id: "components", label: "Components" },
    { id: "pages", label: "Pages" },
    { id: "agents", label: "Agents" },
    { id: "tokens", label: "Tokens" },
    { id: "docs", label: "Docs" },
  ] as const
  const primaryNavEase = [0.25, 1, 0.5, 1] as const
  const isPrimaryActive = (id: string) =>
    route === id ||
    route.startsWith(`${id}/`) ||
    (id === "components" && route === "showcase")

  return (
    <header className="sticky top-0 z-20 border-b border-border/35 bg-card">
      <div className="flex h-14 items-center gap-2 px-2 sm:px-4 md:px-8">
        <Button
          id="nav-trigger"
          variant="ghost"
          size="icon"
          className="size-11 shrink-0 rounded-lg md:hidden"
          onClick={onOpenNav}
          aria-label="Open navigation"
          aria-expanded={navOpen}
          aria-controls="mobile-navigation"
        >
          <List size={18} weight="light" aria-hidden />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="hidden size-11 shrink-0 rounded-lg md:inline-flex"
          onClick={onToggleNav}
          aria-label={navCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!navCollapsed}
          aria-controls="desktop-navigation"
        >
          <SidebarSimple size={16} weight="light" aria-hidden />
        </Button>

        {/* Mobile: a real breadcrumb row ("Components / Page Header") —
            section link first, current page last with aria-current.
            Middle segments (and a long current title) truncate so the
            row holds at 390; every segment is a 44px-tall target. */}
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 flex-1 items-center md:hidden"
        >
          <ol className="flex min-w-0 flex-1 items-center gap-2 whitespace-nowrap">
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1
              const segmentRoute =
                index === 0 && !isLast ? context.parent?.route : undefined
              return (
                <li
                  key={`${crumb}-${index}`}
                  className="flex min-w-0 items-center gap-2"
                >
                  {index > 0 ? (
                    <span aria-hidden className="shrink-0 text-muted-foreground/50">
                      /
                    </span>
                  ) : null}
                  {isLast ? (
                    <span
                      aria-current="page"
                      className="inline-flex min-h-11 min-w-0 items-center text-left text-sm font-normal text-foreground"
                    >
                      <span className="truncate">{crumb}</span>
                    </span>
                  ) : segmentRoute ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(segmentRoute)}
                      className="inline-flex min-h-11 min-w-0 items-center rounded-lg px-1 text-left text-sm font-normal text-muted-foreground outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span className="truncate">{crumb}</span>
                    </button>
                  ) : (
                    <span className="inline-flex min-h-11 min-w-0 items-center text-sm font-normal text-muted-foreground">
                      <span className="truncate">{crumb}</span>
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
        </nav>

        {/* Desktop: breadcrumb — parent segments navigate back cleanly. */}
        <nav
          aria-label="Breadcrumb"
          className="hidden min-w-0 items-center gap-2 text-sm font-normal text-muted-foreground md:flex"
        >
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1
            const parentRoute = !isLast && context.parent ? context.parent.route : null
            return (
              <span key={crumb} className="flex min-w-0 items-center gap-2">
                {index > 0 && (
                  <span aria-hidden className="shrink-0 text-muted-foreground/50">
                    /
                  </span>
                )}
                {index === 0 ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <button
                          type="button"
                          aria-label={`Switch section (currently ${crumb})`}
                          className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg px-2 text-left text-foreground outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                        />
                      }
                    >
                      <span className="min-w-0 truncate">{crumb}</span>
                      <ChevronDownIcon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="min-w-44">
                      {SECTIONS.filter((section) => section.id !== activeSection).map((section) => (
                        <DropdownMenuItem
                          key={section.id}
                          onClick={() => onNavigate(section.id)}
                        >
                          {section.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : parentRoute !== null ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(parentRoute)}
                    className="inline-flex min-h-11 min-w-0 items-center rounded-lg px-2 text-left outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                  >
                    <span className="min-w-0 truncate">{crumb}</span>
                  </button>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 min-w-0 items-center px-2",
                      isLast && "text-foreground",
                    )}
                  >
                    <span className="min-w-0 truncate">{crumb}</span>
                  </span>
                )}
              </span>
            )
          })}
        </nav>

        {/* Centered primary nav (xl screens only, where the header row has
            room beside the sidebar — below xl the sidebar and the mobile
            drawer carry navigation). The active item carries a sliding
            pill plus a 2px brand underline; every target is 44px. */}
        <nav
          aria-label="Primary navigation"
          className="hidden min-w-0 flex-1 items-center justify-center gap-2 xl:flex"
        >
          {primaryNav.map((item) => {
            const active = isPrimaryActive(item.id)
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-normal outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="header-primary-nav-pill"
                    aria-hidden
                    className="absolute inset-x-0.5 inset-y-1 rounded-lg bg-accent shadow-[var(--shadow-surface)]"
                    transition={{ duration: 0.2, ease: primaryNavEase }}
                  />
                ) : null}
                <span className="relative">{item.label}</span>
                {active ? (
                  <span
                    aria-hidden
                    className="absolute bottom-[5px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-brand"
                  />
                ) : null}
              </button>
            )
          })}
        </nav>

        {/* Utility cluster: hairline-separated, 8px rhythm. On mobile only
            search + theme remain (the menu affordance is the List button at
            the far left); Star joins from md up. */}
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <span aria-hidden className="hidden h-6 w-px shrink-0 bg-border/35 md:block" />
          <Button
            variant="outline"
            onClick={onOpenSearch}
            className="hidden h-11 w-44 justify-between rounded-lg px-3 text-muted-foreground lg:inline-flex 2xl:w-52"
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
            className="size-11 shrink-0 rounded-lg lg:hidden"
            aria-label="Search components"
          >
            <SearchIcon />
          </Button>
          <a
            href="https://github.com/Aethlon/Kumi-UI"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Give Kumi UI a star on GitHub"
            title="Give Kumi UI a star on GitHub (MIT)"
            className="group hidden h-11 items-center gap-2 rounded-lg border border-border/35 px-3 text-sm font-normal text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none md:inline-flex"
          >
            <span className="relative grid size-3.5 shrink-0 place-items-center">
              <GithubLogo
                size={14}
                weight="light"
                aria-hidden
                className="transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] group-hover:scale-75 group-hover:opacity-0"
              />
              <Star
                size={14}
                weight="fill"
                aria-hidden
                className="absolute scale-50 text-rx-amber opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] group-hover:scale-100 group-hover:opacity-100"
              />
            </span>
            <span>Star</span>
          </a>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="size-11 shrink-0 rounded-lg"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <Sun weight="light" /> : <Moon weight="light" />}
          </Button>
        </div>
      </div>
    </header>
  )
}

/* Per-category glyph for component rows — one quiet light icon per family,
   so a scanned list reads by shape before it reads by name. */
function categoryIcon(category: string) {
  const props = { size: 16, weight: "light" as const, "aria-hidden": true }
  switch (category) {
    case "Forms":
      return <SlidersHorizontal {...props} />
    case "Navigation":
      return <Compass {...props} />
    case "Overlays":
      return <Stack {...props} />
    case "Data display":
      return <Table {...props} />
    case "Conversation":
      return <ChatsCircle {...props} />
    case "Composer":
      return <PaperPlaneTilt {...props} />
    case "Agents":
      return <Robot {...props} />
    case "Developer":
      return <Code {...props} />
    case "Intelligence":
      return <Brain {...props} />
    case "Generative":
      return <Sparkle {...props} />
    default:
      return <Cube {...props} />
  }
}

function ShortcutHint({ keys }: { keys: string[] }) {
  return (
    <CommandShortcut className="flex items-center gap-1" aria-hidden>
      {keys.map((key, index) => (
        <span key={`${key}-${index}`} className="flex items-center gap-1">
          {index > 0 ? (
            <span className="font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
              then
            </span>
          ) : null}
          <Kbd>{key}</Kbd>
        </span>
      ))}
    </CommandShortcut>
  )
}

function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"

  function go(path: string) {
    navigate(path)
    onOpenChange(false)
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <Command>
        {/* Leading search glyph sits inside the input row; the primitive's
            trailing glyph is hidden so only the leading one reads. */}
        <div className="relative [&_[data-slot=command-input-wrapper]>div>svg]:hidden">
          <MagnifyingGlass
            aria-hidden
            size={16}
            weight="light"
            className="pointer-events-none absolute top-1/2 left-3.5 z-10 -translate-y-1/2 text-muted-foreground"
          />
          <CommandInput placeholder="Search components…" className="pl-9" />
        </div>
        <CommandList className="max-h-[min(52vh,26rem)]">
          <CommandEmpty className="py-8 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            No matches · try a component name
          </CommandEmpty>
          <CommandGroup heading="Navigation">
            <CommandItem value="Home Overview" onSelect={() => go("")}>
              <House aria-hidden size={16} weight="light" />
              <span className="truncate">Home / Overview</span>
              <ShortcutHint keys={["G", "O"]} />
            </CommandItem>
            <CommandItem value="Components catalog" onSelect={() => go("components")}>
              <SquaresFour aria-hidden size={16} weight="light" />
              <span className="truncate">Components catalog</span>
              <ShortcutHint keys={["G", "C"]} />
            </CommandItem>
            <CommandItem
              value="Node canvas"
              onSelect={() => go("components/node-canvas")}
            >
              <Cube aria-hidden size={16} weight="light" />
              <span className="truncate">Node canvas</span>
              <ShortcutHint keys={["G", "N"]} />
            </CommandItem>
            <CommandItem value="Design tokens" onSelect={() => go("tokens")}>
              <Palette aria-hidden size={16} weight="light" />
              <span className="truncate">Design tokens</span>
              <ShortcutHint keys={["G", "T"]} />
            </CommandItem>
            <CommandItem value="Docs" onSelect={() => go("docs")}>
              <BookOpen aria-hidden size={16} weight="light" />
              <span className="truncate">Docs</span>
              <ShortcutHint keys={["G", "D"]} />
            </CommandItem>
            <CommandItem value="Skills" onSelect={() => go("skills")}>
              <Sparkle aria-hidden size={16} weight="light" />
              <span className="truncate">Skills</span>
            </CommandItem>
            <CommandItem value="Changelog" onSelect={() => go("changelog")}>
              <List aria-hidden size={16} weight="light" />
              <span className="truncate">Changelog</span>
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Components">
            {DEMOS.map((demo) => (
              <CommandItem
                key={demo.slug}
                value={`${demo.title} ${demo.slug} ${demo.category}`}
                onSelect={() => go(`components/${demo.slug}`)}
                className="justify-between gap-2"
              >
                {categoryIcon(demo.category)}
                <span className="min-w-0 flex-1 truncate">{demo.title}</span>
                <span className="flex shrink-0 items-center gap-2 font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {NEW_COMPONENT_SLUGS.has(demo.slug) ? (
                    <span className="text-rx-sky uppercase">New</span>
                  ) : null}
                  <span>{demo.slug}</span>
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Actions">
            <CommandItem
              value="Toggle theme"
              onSelect={() => {
                toggleTheme()
                onOpenChange(false)
              }}
            >
              {isDark ? (
                <Sun aria-hidden size={16} weight="light" />
              ) : (
                <Moon aria-hidden size={16} weight="light" />
              )}
              <span className="truncate">Toggle theme</span>
              <CommandShortcut className="font-dotmatrix text-[0.65rem] uppercase">
                {isDark ? "Light" : "Dark"}
              </CommandShortcut>
            </CommandItem>
            <CommandItem value="Agent gallery" onSelect={() => go("agents")}>
              <Robot aria-hidden size={16} weight="light" />
              <span className="truncate">Agent gallery</span>
              <ShortcutHint keys={["G", "A"]} />
            </CommandItem>
            <CommandItem value="Installation" onSelect={() => go("installation")}>
              <Package aria-hidden size={16} weight="light" />
              <span className="truncate">Installation</span>
              <ShortcutHint keys={["G", "I"]} />
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <p className="border-t border-border/35 px-3 py-2 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
          ↑↓ navigate · ↵ open · esc close
        </p>
      </Command>
    </CommandDialog>
  )
}

function ComponentPage({ slug }: { slug: string }) {
  /* Stable identity so the memoized ComponentView can actually bail out
     when the shell re-renders for unrelated state. */
  const handleNavigate = useCallback(
    (nextSlug: string) => navigate(`components/${nextSlug}`),
    [],
  )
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
          the full catalog for every composition.
        </p>
        <Button className="mt-6" onClick={() => navigate("components")}>
          Browse components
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
      onNavigate={handleNavigate}
    />
  )
}

function NotFoundPage({ route }: { route: string }) {
  const sections = [
    { href: "/", label: "Overview", target: "" },
    { href: "/tokens", label: "Design tokens", target: "tokens" },
    { href: "/installation", label: "Installation", target: "installation" },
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
                onClick={(event) => {
                  event.preventDefault()
                  navigate(section.target)
                }}
                className="rounded-lg text-sm font-normal text-foreground underline underline-offset-4 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {section.label}
              </a>
            </li>
          ))}
          {DEMOS.slice(0, 5).map((demo) => (
            <li key={demo.slug}>
              <a
                href={`/components/${demo.slug}`}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`components/${demo.slug}`)
                }}
                className="rounded-lg text-sm font-normal text-foreground underline underline-offset-4 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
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

export default function Viewer() {
  const route = useRoute()

  /* Legacy "/showcase" alias: replaceState (no extra history entry) to the
     browse index and notify the router, which re-renders as "components". */
  useEffect(() => {
    if (route !== "showcase") return
    try {
      window.history.replaceState(window.history.state, "", "/components")
    } catch {
      /* history unavailable */
    }
    window.dispatchEvent(new PopStateEvent("popstate", { state: null }))
  }, [route])

  const [commandOpen, setCommandOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [navCollapsed, setNavCollapsed] = useState(() => {
    try {
      return localStorage.getItem("kumi-nav-collapsed-rail") === "1"
    } catch {
      return false
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem("kumi-nav-collapsed-rail", navCollapsed ? "1" : "0")
    } catch {
      /* storage unavailable */
    }
  }, [navCollapsed])
  /* Transient sheet phases. `dragOffset` (px; 0 = fully open) is the only
     inline transform while a finger owns the sheet; `navSettling` tweens
     it back to identity on release; `navClosing` tweens to -100% then
     unmounts; `sheetEnter` plays the mount keyframe once per open. */
  const [dragOffset, setDragOffset] = useState<number | null>(null)
  const [navClosing, setNavClosing] = useState(false)
  const [navSettling, setNavSettling] = useState(false)
  const [sheetEnter, setSheetEnter] = useState(false)
  const mainRef = useRef<HTMLElement | null>(null)
  const sheetRef = useRef<HTMLDivElement | null>(null)
  const edgeRef = useRef<HTMLDivElement | null>(null)
  const navOpenRef = useRef(false)
  const navClosingRef = useRef(false)
  const isFirstRoute = useRef(true)
  const sheetTimerRef = useRef<number | null>(null)
  /* performance.now() of the last open. A sheet drag must start after it,
     so the touch that opened the drawer can never be read as a drag. */
  const openedAtRef = useRef(0)
  const sheetGestureRef = useRef<{
    startX: number
    startY: number
    time: number
    axis: "x" | "y" | null
    dx: number
    width: number
  } | null>(null)

  /* Scroll memory per route: back/forward restores, a new entry
     starts at the top. Entries we visit are stamped in history.state so
     an arrival on a stamped entry is unambiguously a return. */
  const scrollMemory = useRef<Map<string, number>>(new Map())
  const currentRoute = useRef(route)

  /* Refs are set synchronously inside the transitions below; this effect
     is only a safety net for any future setter added without one. */
  useEffect(() => {
    navOpenRef.current = navOpen
  }, [navOpen])

  useEffect(
    () => () => {
      if (sheetTimerRef.current !== null) {
        window.clearTimeout(sheetTimerRef.current)
        sheetTimerRef.current = null
      }
    },
    [],
  )

  function clearSheetTimer() {
    if (sheetTimerRef.current !== null) {
      window.clearTimeout(sheetTimerRef.current)
      sheetTimerRef.current = null
    }
  }

  /* One timer drives every transient phase: after SHEET_MS the sheet is
     either settled-open (inline transform dropped; the base style is the
     identity) or fully unmounted. Open/close/drag-start clear it first,
     so it can never fire against a newer intent. */
  function scheduleSheetFinalize() {
    clearSheetTimer()
    sheetTimerRef.current = window.setTimeout(() => {
      sheetTimerRef.current = null
      setDragOffset(null)
      if (navClosingRef.current) {
        navClosingRef.current = false
        setNavClosing(false)
      }
      if (navOpenRef.current) {
        setNavSettling(false)
      }
    }, SHEET_MS)
  }

  function openNav() {
    clearSheetTimer()
    const wasOpen = navOpenRef.current
    navClosingRef.current = false
    navOpenRef.current = true
    openedAtRef.current = performance.now()
    setNavClosing(false)
    setDragOffset(null)
    setNavSettling(false)
    setNavOpen(true)
    // Enter keyframe only on a closed->open transition: adding the class
    // to an already-mounted sheet would replay it from -100%.
    if (!wasOpen) setSheetEnter(true)
  }

  /* Drag release, committing open (or bouncing back): tween from the
     finger position to identity, then drop the inline style entirely. */
  function settleSheetOpen() {
    clearSheetTimer()
    navClosingRef.current = false
    navOpenRef.current = true
    openedAtRef.current = performance.now()
    setNavClosing(false)
    setDragOffset(null)
    setSheetEnter(false)
    setNavSettling(true)
    setNavOpen(true)
    scheduleSheetFinalize()
  }

  function beginClose() {
    clearSheetTimer()
    navOpenRef.current = false
    navClosingRef.current = true
    setDragOffset(null)
    setNavSettling(false)
    setSheetEnter(false)
    setNavOpen(false)
    setNavClosing(true)
    scheduleSheetFinalize()
  }

  function closeNav() {
    // Nothing open or mounted: entering the closing phase would mount the
    // sheet just to animate it away. Stay unmounted instead.
    if (!navOpenRef.current && sheetRef.current === null) return
    const wasOpen = navOpenRef.current
    beginClose()
    // The trigger is mobile-only; focusing it after a desktop resize would
    // throw focus away.
    if (wasOpen && window.matchMedia("(max-width: 767px)").matches) {
      document.getElementById("nav-trigger")?.focus({ preventScroll: true })
    }
  }

  useEffect(() => {
    const isFirst = isFirstRoute.current
    isFirstRoute.current = false
    currentRoute.current = route
    document.title =
      route === ""
        ? "Kumi — Agent & Workflow Component Library"
        : `${routeTitle(route)} — Kumi`
    if (navOpenRef.current) beginClose()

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
        openNav()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  /* Edge swipe: a 24px strip below the header. A gesture only takes over
     once it reads as horizontal (|dx| > |dy| after 8px), so vertical
     scrolling keeps working. Touch listeners stay passive; the strip's
     touch-action is pan-y. The first horizontal move mounts the sheet via
     `dragOffset`; release settles to open or closes+unmounts. */
  useEffect(() => {
    const edge = edgeRef.current
    if (!edge) return

    let start: { x: number; y: number; time: number } | null = null
    let axis: "x" | "y" | null = null
    let dx = 0
    let width = 0

    const onStart = (event: TouchEvent) => {
      if (
        event.touches.length !== 1 ||
        navOpenRef.current ||
        navClosingRef.current ||
        sheetGestureRef.current
      ) {
        return
      }
      const touch = event.touches[0]
      start = { x: touch.clientX, y: touch.clientY, time: performance.now() }
      axis = null
      dx = 0
      width = sheetWidthPx()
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
      setDragOffset(Math.max(-width, Math.min(0, -width + dx)))
    }

    const onEnd = () => {
      if (axis !== "x" || !start) {
        start = null
        axis = null
        return
      }
      const elapsed = Math.max(1, performance.now() - start.time)
      if (dx > SWIPE_COMMIT || dx / elapsed > SWIPE_VELOCITY) {
        settleSheetOpen()
      } else {
        closeNav()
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
    // The helpers only read refs and call stable setters, so the
    // mount-time closure stays valid for the strip's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* Swipe left on the open sheet closes it; vertical intent is left to
     the nav list's own scrolling. Handlers ride on the conditionally
     mounted sheet, and a drag may only begin after the open that mounted
     it (`openedAtRef`): the hamburger tap's own touchstart predates that
     stamp and its touchend arrives with no gesture recorded here, so the
     opening tap can never be misread as a sheet drag or a close. */
  function onSheetTouchStart(event: ReactTouchEvent<HTMLDivElement>) {
    if (!navOpenRef.current || navClosingRef.current) return
    if (event.touches.length !== 1) return
    if (event.timeStamp < openedAtRef.current) return
    const touch = event.touches[0]
    sheetGestureRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      time: performance.now(),
      axis: null,
      dx: 0,
      width: sheetRef.current?.getBoundingClientRect().width || sheetWidthPx(),
    }
    // Grabbing the sheet ends any enter/settle tween; the drag owns the
    // transform from here.
    clearSheetTimer()
    setNavSettling(false)
    setSheetEnter(false)
  }

  function onSheetTouchMove(event: ReactTouchEvent<HTMLDivElement>) {
    const gesture = sheetGestureRef.current
    if (!gesture) return
    const touch = event.touches[0]
    if (!touch) return
    const dx = touch.clientX - gesture.startX
    const dy = touch.clientY - gesture.startY
    if (gesture.axis === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
      gesture.axis = Math.abs(dx) <= Math.abs(dy) ? "y" : "x"
    }
    if (gesture.axis !== "x") return
    gesture.dx = dx
    setDragOffset(Math.max(-gesture.width, Math.min(0, dx)))
  }

  function onSheetTouchEnd() {
    const gesture = sheetGestureRef.current
    sheetGestureRef.current = null
    if (!gesture || gesture.axis !== "x") return
    const elapsed = Math.max(1, performance.now() - gesture.time)
    if (gesture.dx < -SWIPE_COMMIT || gesture.dx / elapsed < -SWIPE_VELOCITY) {
      closeNav()
    } else {
      settleSheetOpen()
    }
  }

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

  /* Top-level sections get the dedicated landing layout (landing navbar,
     full-bleed main, no docs sidebar): landing, component/page browsing,
     agents, skills, changelog. Component detail and guides keep the shell. */
  const dedicatedLayout =
    route === "" ||
    route === "components" ||
    route === "showcase" ||
    route === "pages" ||
    route.startsWith("pages/") ||
    route === "agents" ||
    route === "skills" ||
    route.startsWith("skills/") ||
    route === "changelog"

  const page =
    route === "components" || route === "showcase" ? (
      <ComponentsBrowse />
    ) : route.startsWith("components/") ? (
      <ComponentPage slug={route.replace("components/", "")} />
    ) : route === "docs" ? (
      <DocsIndex />
    ) : route.startsWith("docs/") ? (
      <PipeTableFix resetKey={route}>
        <MdxDoc slug={route.replace("docs/", "")} />
      </PipeTableFix>
    ) : route === "pages" ? (
      <PagesBrowse />
    ) : route.startsWith("pages/") ? (
      <PageView slug={route.replace("pages/", "")} />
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
    ) : route === "skills" ? (
      <Skills />
    ) : route.startsWith("skills/") ? (
      <Skills domain={route.replace("skills/", "")} />
    ) : route === "changelog" ? (
      <Changelog />
    ) : route === "" ? (
      <Overview />
    ) : (
      <NotFoundPage route={route} />
    )

  /* Stable identity so memoized sidebar groups do not re-render when the
     shell re-renders for unrelated state. beginClose only touches refs
     and stable setters, so the first-render closure stays correct. */
  const go = useCallback((id: string) => {
    navigate(id)
    // Mobile sheet closes (the route effect would too); on desktop the
    // sheet is unmounted and there is nothing to close.
    if (navOpenRef.current) beginClose()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* The sheet/scrim render only in a live phase. Inline styles exist only
     while dragging (finger-owned), settling (tween to identity), or
     closing (tween out); a settled-open sheet has no inline style at all,
     and a closed one is not in the DOM. */
  const sheetMounted = navOpen || navClosing || dragOffset !== null
  const playEnter =
    sheetEnter &&
    navOpen &&
    dragOffset === null &&
    !navClosing &&
    !navSettling
  const sheetStyle: CSSProperties | undefined =
    dragOffset !== null
      ? {
          transform: `translate3d(${dragOffset}px, 0, 0)`,
          transition: "none",
        }
      : navClosing
        ? {
            transform: "translate3d(-100%, 0, 0)",
            transition: SHEET_EXIT_TWEEN,
          }
        : navSettling
          ? {
              transform: "translate3d(0, 0, 0)",
              transition: SHEET_SETTLE_TWEEN,
            }
          : undefined
  const scrimStyle: CSSProperties | undefined =
    dragOffset !== null
      ? {
          opacity: Math.max(0, Math.min(1, 1 + dragOffset / sheetWidthPx())),
          transition: "none",
        }
      : navClosing
        ? { opacity: 0, transition: SCRIM_EXIT_TWEEN }
        : navSettling
          ? { opacity: 1, transition: SCRIM_SETTLE_TWEEN }
          : undefined

  return (
    <div
      id="main"
      className="relative min-h-svh overflow-x-clip bg-background font-normal text-foreground"
    >
      <a
        href="#main"
        onClick={(event) => {
          // The hash is free for anchors now, but "#main" would still only
          // scroll; move focus to the landmark programmatically instead.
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

      {dedicatedLayout ? (
        <div className="flex min-h-svh flex-col">
          <LandingNavbar
            onOpenSearch={() => setCommandOpen(true)}
            onOpenNav={openNav}
            currentRoute={route}
          />
          <main ref={mainRef} tabIndex={-1} className="w-full flex-1 outline-none">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={route || "landing"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {page}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      ) : (
        <div className="flex w-full">
          <aside
            id="desktop-navigation"
            className={cn(
              "sticky top-0 hidden h-svh shrink-0 bg-background transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] md:block",
              navCollapsed ? "w-0 overflow-hidden" : "w-64",
            )}
            aria-hidden={navCollapsed}
            inert={navCollapsed}
          >
            <SidebarNav route={route} onNavigate={go} />
          </aside>

          <div className="min-w-0 flex-1 overflow-clip rounded-2xl bg-card">
            <Header
              route={route}
              navOpen={navOpen}
              navCollapsed={navCollapsed}
              onToggleNav={() => setNavCollapsed((value) => !value)}
              onOpenNav={openNav}
              onOpenSearch={() => setCommandOpen(true)}
              onNavigate={go}
            />
            <main
              ref={mainRef}
              tabIndex={-1}
              className={cn(
                "mx-auto w-full outline-none",
                route.startsWith("pages/")
                  ? "max-w-none px-0 pt-0 pb-0"
                  : "max-w-4xl px-5 pt-10 pb-24 sm:px-10 lg:px-14",
                (route === "components" ||
                  route === "showcase" ||
                  route === "agents" ||
                  route.startsWith("components/")) &&
                  "max-w-none",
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
      )}

      {/* Edge-swipe strip: 24px, below the header so the menu trigger stays
          tappable. pan-y leaves vertical scrolling to the browser. */}
      <div
        ref={edgeRef}
        aria-hidden
        className="fixed top-14 bottom-0 left-0 z-30 md:hidden"
        style={{ width: SWIPE_EDGE, touchAction: "pan-y" }}
      />

      {/* Scrim + sheet mount only while open, dragging, settling, or
          closing (250ms exit). Closed = unmounted: nothing off-screen, no
          shadow bleed at the edge, nothing in the tab order or a11y tree.
          inert + aria-hidden cover the dragging-in/closing phases, when
          the panel is mounted but the drawer is not open. */}
      {sheetMounted ? (
        <>
          <div
            aria-hidden
            onClick={closeNav}
            style={scrimStyle}
            className={cn(
              "fixed inset-0 z-40 bg-overlay md:hidden",
              playEnter && "s02-scrim-in",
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
            style={sheetStyle}
            onTouchStart={onSheetTouchStart}
            onTouchMove={onSheetTouchMove}
            onTouchEnd={onSheetTouchEnd}
            onTouchCancel={onSheetTouchEnd}
            className={cn(
              "fixed inset-y-0 left-0 z-40 flex w-[min(20rem,88vw)] flex-col bg-background md:hidden",
              // Elevation only in the open state: a dragging or closing
              // panel carries no shadow, so nothing smudges the left edge
              // while it is off-screen or in transit.
              navOpen &&
                dragOffset === null &&
                "shadow-[var(--shadow-modal)]",
              playEnter && "s02-sheet-in",
              navOpen ? "pointer-events-auto" : "pointer-events-none",
            )}
          >
            <SidebarNav
              variant="sheet"
              active={navOpen}
              route={route}
              onNavigate={go}
              onClose={closeNav}
            />
          </div>
        </>
      ) : null}

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <Toaster />
    </div>
  )
}
