import {
  ArrowUpRight,
  ChatCenteredText,
  GitPullRequest,
  GithubLogo,
  ShieldCheck,
  Sparkle,
} from "@phosphor-icons/react"

import { GITHUB_ISSUES_URL, GITHUB_REPO_URL } from "./landingData"

const COMMUNITY_CARDS = [
  {
    code: "REQUESTS",
    Icon: ChatCenteredText,
    title: "Request features & new components",
    detail:
      "Want an enhancement to an existing primitive or a brand-new component? Open an issue on GitHub — we track every request and notify you as soon as it goes live.",
    cta: "Open GitHub request",
    href: GITHUB_ISSUES_URL,
  },
  {
    code: "CONTRIBUTE",
    Icon: GitPullRequest,
    title: "Sharpen motion, UI & accessibility",
    detail:
      "Contributors are warmly welcome. We prioritize PRs that refine motion curves, interactive clarity, keyboard support, and visual craft over adding unused standalone components.",
    cta: "View repo & guidelines",
    href: GITHUB_REPO_URL,
  },
  {
    code: "ROADMAP",
    Icon: Sparkle,
    title: "Continuous drops coming soon",
    detail:
      "Regular updates, richer interactive canvases, new lattice & agent telemetry enhancements, and tighter responsiveness are shipping continuously under MIT.",
    cta: "Follow releases",
    href: `${GITHUB_REPO_URL}/releases`,
  },
] as const

export function OpenSourceSection() {
  return (
    <section
      aria-label="Open source and community"
      className="border-b border-border/30 bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 font-dotmatrix text-xs text-muted-foreground uppercase">
              <span className="text-foreground">04</span>
              <span aria-hidden className="h-px w-5 bg-border/60" />
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={13} weight="light" className="text-rx-emerald" aria-hidden />
                Open source · MIT License
              </span>
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Open source under MIT. Built in public on GitHub.
            </h2>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed font-normal text-muted-foreground">
              Every component, token scale, and workflow canvas is free to fork,
              customize, and ship in production — with continuous UI and motion
              upgrades on the way.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-normal text-primary-foreground transition-[transform,background-color] duration-200 ease-[var(--ease-snappy)] hover:scale-[1.015] active:scale-[0.985] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <GithubLogo size={16} weight="light" aria-hidden />
              Star Aethlon/Kumi-UI
              <ArrowUpRight size={14} weight="light" aria-hidden />
            </a>
            <a
              href={GITHUB_ISSUES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border/35 bg-card px-4 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:border-border/65 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              Request feature / component
              <ArrowUpRight size={14} weight="light" aria-hidden />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {COMMUNITY_CARDS.map((card) => {
            const Icon = card.Icon
            return (
              <div
                key={card.code}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-border/35 bg-card p-6 transition-colors duration-200 ease-[var(--ease-snappy)] hover:border-border/65"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                      {card.code}
                    </span>
                    <Icon size={17} weight="light" className="text-muted-foreground" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-lg font-normal text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed font-normal text-muted-foreground">
                    {card.detail}
                  </p>
                </div>

                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 font-dotmatrix text-xs text-foreground/85 uppercase transition-colors hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  {card.cta}
                  <ArrowUpRight size={13} weight="light" aria-hidden />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
