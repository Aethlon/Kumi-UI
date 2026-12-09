import { ArrowRight, ArrowUpRight, GithubLogo } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"

import { DEMOS } from "../../demos"
import { navigate } from "../../route"
import { GITHUB_ISSUES_URL, GITHUB_REPO_URL } from "./landingData"

const FOOTER_GROUPS = [
  {
    heading: "Library",
    links: [
      { label: "All components", route: "components", href: "/components" },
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
    <footer className="bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-border/30 pb-16 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-micro">Ready to compose</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Build calmer agent interfaces.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={() => navigate("components")} className="gap-2">
              Open /components catalog
              <ArrowRight size={15} weight="light" aria-hidden />
            </Button>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border/35 bg-card px-4 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:border-border/65 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <GithubLogo size={16} weight="light" aria-hidden />
              GitHub · MIT
              <ArrowUpRight size={14} weight="light" className="text-muted-foreground" aria-hidden />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <p className="text-base font-semibold tracking-tight text-foreground">
              kumi<span className="text-muted-foreground">.</span>
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">
              Borderless, matte React component library for agentic consoles,
              dashboards, and spatial node workflows.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={GITHUB_ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase transition-colors hover:text-foreground"
              >
                Request feature / component
                <ArrowUpRight size={11} weight="light" aria-hidden />
              </a>
            </div>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.heading}>
              <p className="text-micro">{group.heading}</p>
              <ul className="mt-3 grid gap-2">
                {group.links.map((link) => (
                  <li key={link.route}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        navigate(link.route)
                      }}
                      className="text-xs text-muted-foreground transition-colors hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border/25 pt-6 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
          <span>KUMI UI · MIT LICENSE · AETHLON</span>
          <span>{DEMOS.length} COMPONENTS · V0.1.0</span>
        </div>
      </div>
    </footer>
  )
}
