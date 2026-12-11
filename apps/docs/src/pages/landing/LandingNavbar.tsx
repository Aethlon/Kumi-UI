
import { Button } from "@kumi/ui/button"
import { Kbd } from "@kumi/ui/kbd"
import { useTheme } from "@kumi/ui/theme"
import {
  SearchIcon,
  ArrowRightIcon as ArrowRight,
  GithubLogoIcon as GithubLogo,
  PlainListIcon as List,
  MoonIcon as Moon,
  SunIcon as Sun,
} from "@kumi/icons"

import { DEMOS } from "../../demos"
import { navigate } from "../../route"
import { GITHUB_REPO_URL } from "./landingData"
import { LANDING_CONTAINER } from "./shared"

const TOP_LINKS = [
  { label: "Components", route: "components", href: "/components" },
  { label: "Pages", route: "pages", href: "/pages" },
  { label: "Agents", route: "agents", href: "/agents" },
  { label: "Skills", route: "skills", href: "/skills" },
] as const

export function LandingNavbar({
  onOpenSearch,
  onOpenNav,
  currentRoute,
}: {
  onOpenSearch?: () => void
  onOpenNav?: () => void
  /* Active top-level section, highlighted in the primary nav. */
  currentRoute?: string
}) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"

  return (
    <header className="sticky top-0 z-30 border-b border-border/30 bg-background">
      <div className={`${LANDING_CONTAINER} flex h-14 items-center justify-between gap-4`}>
        <div className="flex items-center gap-3">
          {onOpenNav ? (
            <Button
              variant="ghost"
              size="icon"
              className="-ml-2 size-11 md:hidden"
              onClick={onOpenNav}
              aria-label="Open navigation"
            >
              <List size={18} weight="light" aria-hidden />
            </Button>
          ) : null}

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              navigate("")
            }}
            className="flex items-baseline gap-2.5 rounded-md px-1 py-1 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="text-base font-semibold tracking-tight text-foreground">
              kumi<span className="text-muted-foreground">.</span>
            </span>
            <span className="hidden font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
              {DEMOS.length} COMPONENTS · MIT
            </span>
          </a>
        </div>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {TOP_LINKS.map((item) => {
            const active =
              currentRoute === item.route ||
              currentRoute?.startsWith(`${item.route}/`) ||
              (item.route === "components" && currentRoute === "showcase")
            return (
              <a
                key={item.route}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(item.route)
                }}
                className={`rounded-md px-3 py-1.5 text-sm font-normal transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${
                  active
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          {onOpenSearch ? (
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenSearch}
              className="hidden w-40 justify-between text-muted-foreground lg:flex"
            >
              <span className="flex items-center gap-2">
                <SearchIcon />
                Search
              </span>
              <Kbd>⌘K</Kbd>
            </Button>
          ) : null}
          {onOpenSearch ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={onOpenSearch}
              aria-label="Search components"
              className="size-11 lg:hidden"
            >
              <SearchIcon />
            </Button>
          ) : null}

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kumi UI on GitHub"
            title="View Kumi UI on GitHub (MIT)"
            className="inline-flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-9"
          >
            <GithubLogo size={17} weight="light" aria-hidden />
          </a>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="size-11 text-muted-foreground hover:text-foreground sm:size-9"
          >
            {isDark ? <Sun size={16} weight="light" /> : <Moon size={16} weight="light" />}
          </Button>

          <Button
            size="sm"
            onClick={() => navigate("components")}
            className="hidden gap-1.5 sm:inline-flex"
          >
            Browse components
            <ArrowRight size={13} weight="light" aria-hidden />
          </Button>
        </div>
      </div>
    </header>
  )
}
