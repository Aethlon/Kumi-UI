import {
  ArrowUpRightIcon as ArrowUpRight,
  ChatCenteredTextIcon as ChatCenteredText,
  GitPullRequestIcon as GitPullRequest,
  GithubLogoIcon as GithubLogo,
  ShieldCheckIcon as ShieldCheck,
  SparkleIcon as Sparkle,
} from "@kumi/icons"

import { DEMOS, demosByCategory } from "../../demos"
import { GITHUB_ISSUES_URL, GITHUB_REPO_URL } from "./landingData"
import {
  LANDING_CONTAINER,
  LANDING_PAD,
  LANDING_SECTION,
  Reveal,
  SectionHeader,
} from "./shared"

const COMMUNITY_ROWS = [
  {
    code: "REQUESTS",
    Icon: ChatCenteredText,
    title: "Request a feature or component",
    detail:
      "Open an issue and it is tracked publicly. You hear back as soon as the request ships.",
    cta: "Open GitHub issue",
    href: GITHUB_ISSUES_URL,
  },
  {
    code: "CONTRIBUTE",
    Icon: GitPullRequest,
    title: "Contribute motion, UI and accessibility",
    detail:
      "Pull requests that sharpen easing curves, keyboard paths and visual craft come first.",
    cta: "Read the repo",
    href: GITHUB_REPO_URL,
  },
  {
    code: "RELEASES",
    Icon: Sparkle,
    title: "Follow continuous drops",
    detail:
      "New components, interaction upgrades and responsive passes ship continuously under MIT.",
    cta: "Browse releases",
    href: `${GITHUB_REPO_URL}/releases`,
  },
] as const

const componentCount = DEMOS.length.toLocaleString("en-US")
const familyCount = demosByCategory().length

const LICENSE_SPECS = [
  { label: "License", value: "MIT" },
  { label: "Components", value: componentCount },
  { label: "Families", value: String(familyCount) },
  { label: "Commercial use", value: "Allowed" },
] as const

export function OpenSourceSection() {
  return (
    <section aria-label="Open source and community" className={LANDING_SECTION}>
      <div className={`${LANDING_CONTAINER} ${LANDING_PAD}`}>
        <SectionHeader
          index="06"
          eyebrow="Open source"
          title="MIT licensed. Built in public."
          description="Every component, token scale and canvas is free to fork, extend and ship in production. Contributions that sharpen motion, accessibility and interaction are prioritized."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-border/35 bg-card p-6">
              <div>
                <p className="flex items-center gap-2 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                  <ShieldCheck size={14} weight="light" className="text-rx-emerald" aria-hidden />
                  License
                </p>
                <h3 className="mt-4 font-sans text-2xl font-medium tracking-[-0.02em] text-foreground">
                  MIT · no seat limits
                </h3>
                <p className="mt-2 max-w-[42ch] text-sm leading-relaxed font-normal text-muted-foreground">
                  Use it commercially, fork it privately, ship it publicly. {componentCount}{" "}
                  components across {familyCount} families, one permissive license.
                </p>
                <ul className="mt-6 divide-y divide-border/25 border-y border-border/25">
                  {LICENSE_SPECS.map((spec) => (
                    <li key={spec.label} className="flex items-center justify-between gap-4 py-2.5">
                      <span className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                        {spec.label}
                      </span>
                      <span className="text-sm font-normal text-foreground tabular-nums">
                        {spec.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-normal text-primary-foreground transition-[transform,background-color] duration-200 ease-[var(--ease-snappy)] hover:scale-[1.015] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.985] motion-reduce:transition-none"
                >
                  <GithubLogo size={16} weight="light" aria-hidden />
                  Star Aethlon/Kumi-UI
                  <ArrowUpRight size={14} weight="light" aria-hidden />
                </a>
                <a
                  href={GITHUB_ISSUES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border/35 bg-background px-4 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
                >
                  Request something
                  <ArrowUpRight size={14} weight="light" aria-hidden />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={80}>
            <ul className="divide-y divide-border/30 border-y border-border/30">
              {COMMUNITY_ROWS.map((row) => {
                const Icon = row.Icon
                return (
                  <li key={row.code}>
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-11 items-start gap-4 py-5 transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:px-2"
                    >
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-border/35 bg-card text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-foreground">
                        <Icon size={17} weight="light" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                            {row.code}
                          </span>
                          <h3 className="text-base font-normal text-foreground">{row.title}</h3>
                        </div>
                        <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed font-normal text-muted-foreground">
                          {row.detail}
                        </p>
                        <span className="mt-2 inline-flex items-center gap-1 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-foreground">
                          {row.cta}
                          <ArrowUpRight
                            size={12}
                            weight="light"
                            aria-hidden
                            className="transition-transform duration-200 ease-[var(--ease-snappy)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                          />
                        </span>
                      </div>
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
