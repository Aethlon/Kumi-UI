import { memo, useEffect, useMemo, useRef, useState } from "react"
import { CheckIcon, CopyIcon, SearchIcon, XIcon } from "@kumi/icons"

import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"
import { cn } from "@kumi/utils"

import { SKILLS, SKILL_DOMAINS, type SkillEntry } from "./skills-data"

/*
 * Skills index — a landing-style page (rendered under the landing navbar, no
 * docs sidebar) cataloguing frontend agent skills. Data lives in
 * ./skills-data. Search filters by name and description; the domain chip
 * bar narrows by domain, seeded from the optional `domain` prop. Cards offer
 * the `npx skills add ...` install command with a copy affordance where one
 * is available.
 */

const TOTAL = SKILLS.length

const DOMAIN_TITLES = new Map(SKILL_DOMAINS.map((domain) => [domain.slug, domain.title] as const))
const DOMAIN_SLUGS = new Set(SKILL_DOMAINS.map((domain) => domain.slug))

function normalizeDomain(domain: string | undefined): string {
  return domain && DOMAIN_SLUGS.has(domain) ? domain : "all"
}

const SkillCard = memo(function SkillCard({
  skill,
  domainTitle,
}: {
  skill: SkillEntry
  domainTitle: string
}) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function copyInstall() {
    if (!skill.install) return
    navigator.clipboard?.writeText(skill.install).catch(() => {})
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <article className="flex h-full flex-col rounded-xl border border-border/35 bg-card p-5 transition-[border-color] duration-150 ease-[var(--ease-snappy)] hover:border-border/60 focus-within:border-border/60 motion-reduce:transition-none">
      <div className="flex items-center gap-3">
        <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
          {domainTitle}
        </p>
      </div>

      <h3 className="mt-3 text-base leading-snug font-normal break-words text-foreground">
        {skill.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed font-normal text-muted-foreground">
        {skill.description}
      </p>

      {skill.install ? (
        <div className="mt-4 flex items-center gap-1 rounded-lg bg-muted/45 py-1 pr-1 pl-3">
          <code
            title={skill.install}
            className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground"
          >
            {skill.install}
          </code>
          <button
            type="button"
            onClick={copyInstall}
            aria-label={`Copy install command for ${skill.name}: ${skill.install}`}
            className={cn(
              "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-md text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none sm:min-h-9 sm:min-w-9",
              copied && "text-foreground",
            )}
          >
            {copied ? (
              <>
                <CheckIcon size={14} weight="light" aria-hidden />
                <span className="sr-only">Copied</span>
              </>
            ) : (
              <>
                <CopyIcon size={14} weight="light" aria-hidden />
                <span className="sr-only">Copy install command</span>
              </>
            )}
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? "Install command copied to clipboard" : ""}
          </span>
        </div>
      ) : null}

    </article>
  )
})

export function Skills({ domain }: { domain?: string }) {
  const [query, setQuery] = useState("")
  const [activeDomain, setActiveDomain] = useState(() => normalizeDomain(domain))

  /* Keep the starting filter in sync if the route domain changes. */
  useEffect(() => {
    setActiveDomain(normalizeDomain(domain))
  }, [domain])

  const normalizedQuery = query.trim().toLowerCase()
  const filtering = normalizedQuery.length > 0 || activeDomain !== "all"

  const filtered = useMemo(() => {
    return SKILLS.filter((skill) => {
      if (activeDomain !== "all" && skill.domain !== activeDomain) return false
      if (!normalizedQuery) return true
      return (
        skill.name.toLowerCase().includes(normalizedQuery) ||
        skill.description.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [activeDomain, normalizedQuery])

  const activeMeta =
    activeDomain === "all"
      ? null
      : (SKILL_DOMAINS.find((item) => item.slug === activeDomain) ?? null)

  function clearFilters() {
    setQuery("")
    setActiveDomain("all")
  }

  const chipClass = (selected: boolean) =>
    cn(
      "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-3 outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none sm:min-h-9",
      selected
        ? "bg-foreground text-background"
        : "text-muted-foreground hover:bg-accent hover:text-foreground",
    )

  return (
    <div className="w-full bg-background text-foreground">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <header className="pt-10 pb-10 sm:pt-16 sm:pb-14">
          <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
            Kumi · Agent skills
          </p>
          <h1 className="mt-5 text-4xl leading-[1.05] font-semibold tracking-tight text-pretty text-foreground sm:text-5xl">
            Skills
          </h1>
          <p className="mt-5 max-w-[62ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
            Reusable SKILL.md playbooks for AI coding agents — frontend only, from React
            and Next.js patterns to web app tooling. Search the library, then copy an
            install command to add a skill to your agent.
          </p>
          <p className="mt-6 font-dotmatrix text-xs tracking-wider text-muted-foreground tabular-nums uppercase">
            {TOTAL} frontend skills · React, Next.js &amp; web apps
          </p>
        </header>

        <div className="flex flex-col gap-3">
          <div className="relative min-w-0">
            <SearchIcon
              aria-hidden
              size={16}
              weight="light"
              className="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.stopPropagation()
                  setQuery("")
                }
              }}
              placeholder="Search skills by name or description…"
              aria-label="Search skills"
              className="min-h-11 pr-11 pl-9 sm:min-h-9"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-1 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:size-9"
              >
                <XIcon size={14} weight="light" aria-hidden />
              </button>
            ) : null}
          </div>

          <div
            role="group"
            aria-label="Filter skills by domain"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              aria-pressed={activeDomain === "all"}
              onClick={() => setActiveDomain("all")}
              className={cn(chipClass(activeDomain === "all"), "font-dotmatrix text-xs tracking-wider uppercase")}
            >
              All
              <span className="tabular-nums opacity-70">{TOTAL}</span>
            </button>
            {SKILL_DOMAINS.map((item) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={activeDomain === item.slug}
                onClick={() => setActiveDomain(item.slug)}
                className={cn(chipClass(activeDomain === item.slug), "font-dotmatrix text-xs tracking-wider uppercase")}
              >
                {item.title}
                <span className="tabular-nums opacity-70">{item.count}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p
              role="status"
              aria-live="polite"
              className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase tabular-nums"
            >
              {filtering ? `${filtered.length} / ${TOTAL} skills` : `${TOTAL} skills`}
              {activeMeta ? ` · ${activeMeta.title}` : ""}
            </p>
            {activeMeta ? (
              <p className="text-sm font-normal text-muted-foreground">{activeMeta.blurb}</p>
            ) : null}
          </div>
        </div>

        {filtered.length > 0 ? (
          <section aria-label="Skills" className="pt-6 pb-16 sm:pb-20">
            <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {filtered.map((skill) => (
                <SkillCard
                  key={`${skill.domain}:${skill.name}`}
                  skill={skill}
                  domainTitle={DOMAIN_TITLES.get(skill.domain) ?? skill.domain}
                />
              ))}
            </div>
          </section>
        ) : (
          <section aria-label="Skills" className="pt-6 pb-16 sm:pb-20">
            <div className="rounded-xl border border-border/35 bg-card px-5 py-12 text-center sm:px-8">
              <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                No results
              </p>
              <h2 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                No skills match your filters
              </h2>
              <p className="mx-auto mt-2 max-w-[52ch] text-sm leading-relaxed font-normal text-muted-foreground">
                {normalizedQuery
                  ? `Nothing in the library matches “${query.trim()}”${activeMeta ? ` in ${activeMeta.title}` : ""}. Try a shorter search or a different domain.`
                  : "Try a different domain to keep browsing the library."}
              </p>
              <div className="mt-6 flex justify-center">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={clearFilters}
                  className="min-h-11 border border-border/35 bg-background shadow-[var(--shadow-surface)] hover:bg-accent sm:min-h-9"
                >
                  Clear filters
                </Button>
              </div>
            </div>
          </section>
        )}

        <footer className="border-t border-border/30 py-10 sm:py-12">
          <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
            Install
          </p>
          <p className="mt-3 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
            Copy the{" "}
            <code className="font-dotmatrix text-xs text-foreground">npx skills add</code>{" "}
            command on any card and run it in your project to add that skill to your
            coding agent.
          </p>
        </footer>
      </div>
    </div>
  )
}
