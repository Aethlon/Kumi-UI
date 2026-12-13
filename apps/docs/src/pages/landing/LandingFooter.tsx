import { ArrowUpRightIcon as ArrowUpRight, GithubLogoIcon as GithubLogo } from "@kumi/icons"

import { CURRENT_VERSION } from "../../changelog-data"
import { DEMOS } from "../../demos"
import { navigate } from "../../route"
import { GITHUB_ISSUES_URL, GITHUB_REPO_URL } from "./landingData"
import { LANDING_CONTAINER } from "./shared"

const FOOTER_GROUPS = [
  {
    heading: "Library",
    links: [
      { label: "All components", route: "components", href: "/components" },
      { label: "Full pages", route: "pages", href: "/pages" },
      { label: "Node canvas", route: "components/node-canvas", href: "/components/node-canvas" },
      { label: "Agent gallery", route: "agents", href: "/agents" },
      { label: "Design tokens", route: "tokens", href: "/tokens" },
    ],
  },
  {
    heading: "Guides",
    links: [
      { label: "Installation", route: "installation", href: "/installation" },
      { label: "Theming", route: "theming", href: "/theming" },
      { label: "Theme generator", route: "create", href: "/create" },
      { label: "Documentation", route: "docs", href: "/docs" },
    ],
  },
  {
    heading: "Featured slugs",
    links: [
      { label: "approval-gates", route: "components/approval-gates", href: "/components/approval-gates" },
      { label: "agent-inbox", route: "components/agent-inbox", href: "/components/agent-inbox" },
      { label: "tool-calls-network", route: "components/tool-calls-network", href: "/components/tool-calls-network" },
      { label: "handoff-swimlanes", route: "components/handoff-swimlanes", href: "/components/handoff-swimlanes" },
    ],
  },
] as const

export function LandingFooter() {
  return (
    <footer className="bg-background">
      <div className={LANDING_CONTAINER}>
        <div className="grid gap-10 pt-16 pb-14 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault()
                navigate("")
              }}
              className="inline-flex rounded-md px-1 py-1 text-base font-semibold tracking-tight text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span>
                kumi<span className="text-muted-foreground">.</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed font-normal text-muted-foreground">              Matte React components for agentic consoles, dashboards and spatial node
              workflows. MIT, forever.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
              >
                <GithubLogo size={14} weight="light" aria-hidden />
                GitHub
                <ArrowUpRight size={11} weight="light" aria-hidden />
              </a>
              <a
                href={GITHUB_ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
              >
                Issues
                <ArrowUpRight size={11} weight="light" aria-hidden />
              </a>
            </div>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                {group.heading}
              </p>
              <ul className="mt-4 grid gap-1">
                {group.links.map((link) => (
                  <li key={link.route}>
                    <a
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(link.route)
                      }}
                      className="inline-flex min-h-11 items-center text-sm font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:min-h-9"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/25 py-6 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
          <span>Kumi UI · MIT License · Aethlon</span>
          <span className="tabular-nums">
            {DEMOS.length.toLocaleString("en-US")} components · v{CURRENT_VERSION}
          </span>
        </div>
      </div>
    </footer>
  )
}
