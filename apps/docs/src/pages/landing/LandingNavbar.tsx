
import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { Kbd } from "@kumi/ui/kbd"
import { useTheme } from "@kumi/ui/theme"
import {
  SearchIcon,
  ArrowRightIcon as ArrowRight,
  CheckIcon as Check,
  CopyIcon as Copy,
  GithubLogoIcon as GithubLogo,
  PlainListIcon as List,
  MoonIcon as Moon,
  SunIcon as Sun,
  XIcon as X,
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
  const [announceOpen, setAnnounceOpen] = useState(true)
  const [announceCopied, setAnnounceCopied] = useState(false)

  function copyNpmInstall() {
    navigator.clipboard?.writeText("npm install @aethlon/kumi-ui").catch(() => {})
    setAnnounceCopied(true)
    window.setTimeout(() => setAnnounceCopied(false), 1800)
  }

  return (
    <>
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
      {announceOpen ? (
        <div className="border-b border-brand/25 bg-brand/10">
          <div
            className={`${LANDING_CONTAINER} flex flex-nowrap items-center justify-between gap-x-4 py-1.5`}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-widest text-brand uppercase">
                New
              </span>
              <p className="truncate text-xs font-normal text-foreground">
                Kumi is on npm —{" "}
                <code className="font-dotmatrix text-xs text-foreground">
                  npm install @aethlon/kumi-ui
                </code>
              </p>
              <button
                type="button"
                onClick={copyNpmInstall}
                aria-label="Copy npm install command"
                className="inline-flex min-h-8 min-w-8 shrink-0 items-center justify-center gap-1.5 rounded-md text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
              >
                {announceCopied ? (
                  <Check size={13} weight="light" aria-hidden />
                ) : (
                  <Copy size={13} weight="light" aria-hidden />
                )}
                <span className="sr-only" aria-live="polite">
                  {announceCopied ? "Install command copied" : ""}
                </span>
              </button>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => navigate("changelog")}
                className="hidden min-h-8 items-center gap-1 rounded-md px-2 text-xs font-normal text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:inline-flex"
              >
                See what's new
                <ArrowRight size={12} weight="light" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setAnnounceOpen(false)}
                aria-label="Dismiss announcement"
                className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
              >
                <X size={13} weight="light" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
