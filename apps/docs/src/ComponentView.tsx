import { Fragment, memo, useEffect, useState, type MouseEvent } from "react"
import { createPortal } from "react-dom"

import { Button } from "@kumi/ui/button"
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowDownIcon as ArrowDown,
  ArrowUpRightIcon as ArrowUpRight,
  CopyIcon as Copy,
  GithubLogoIcon as GithubLogo,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { COMPONENT_CREATED_AT, COMPONENT_CREDITS } from "./changelog-data"
import { ContributorAvatar, githubIdFor } from "./ContributorAvatar"
import { componentDocSections, ComponentDocs } from "./ComponentDocs.tsx"
import { getComponentDoc } from "./componentDocsData.ts"
import { DEMO_BY_SLUG, type DemoEntry } from "./demos"
import { DemoFrame } from "./DemoFrame"
import { MDX_SLUGS } from "./pages/MdxDoc"

/* Linear component page: title, preview, one compact install row, docs,
   pagination. Metadata is stated once — the category line above the
   title — instead of repeating across an eyebrow, a stage caption, a
   desktop rail and a mobile colophon. The breadcrumb in the viewer
   header already carries the Components / title path. */
interface ComponentViewProps {
  entry: DemoEntry
  previous?: DemoEntry
  next?: DemoEntry
  installCommand: string
  onNavigate: (slug: string) => void
}

/* Copyable install bar. The command may be longer than the viewport at
   390px, so the <code> stays one line and scrolls horizontally inside its
   row — it never wraps and never pushes the page sideways. Rendering is
   tokenized for signal only (runner muted, package emerald, verb amber,
   @kumi target in brand); the copy button still writes the raw command. */
function installTokenClass(token: string, index: number) {
  if (index === 0) return "text-muted-foreground"
  if (token.startsWith("shadcn")) return "text-rx-emerald"
  if (token === "add") return "text-rx-amber"
  if (token.startsWith("@kumi/")) return "text-brand"
  return "text-foreground"
}

function InstallBar({ command, className }: { command: string; className?: string }) {
  const tokens = command.trim().split(/\s+/)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-2 rounded-lg bg-muted/40 py-1.5 pr-1.5 pl-2.5",
        className,
      )}
    >
      <span aria-hidden className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
        $
      </span>
      <code
        title={command}
        className="min-w-0 flex-1 overflow-x-auto overscroll-x-contain font-dotmatrix text-xs whitespace-nowrap text-foreground"
      >
        {tokens.map((token, index) => (
          <Fragment key={`${token}-${index}`}>
            {index > 0 ? " " : null}
            <span className={installTokenClass(token, index)}>{token}</span>
          </Fragment>
        ))}
      </code>
      <Button
        variant="ghost"
        size="icon-xs"
        className="relative size-8 shrink-0 after:absolute after:-inset-1.5 after:content-['']"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy install command"}
      >
        {copied ? <CheckIcon /> : <Copy weight="light" />}
      </Button>
    </div>
  )
}

const UTILITY_LINK =
  "inline-flex min-h-11 items-center gap-1.5 text-sm font-normal text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"

/* One compact arrow + title cell used by both the in-flow footer nav and
   the sticky mobile bar, so the two never drift apart. */
function PageStep({
  entry,
  direction,
  onNavigate,
  className,
}: {
  entry: DemoEntry
  direction: "previous" | "next"
  onNavigate: (slug: string) => void
  className?: string
}) {
  const label = direction === "previous" ? "Previous" : "Next"

  return (
    <button
      type="button"
      onClick={() => onNavigate(entry.slug)}
      aria-label={`${label}: ${entry.title}`}
      className={cn(
        "group flex min-h-14 min-w-0 flex-1 items-center gap-2 px-4 py-2.5 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
        direction === "next" ? "justify-end text-right" : "text-left",
        className,
      )}
    >
      {direction === "previous" ? (
        <ChevronLeftIcon
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:-translate-x-0.5"
        />
      ) : null}
      <span className="min-w-0">
        <span className="text-micro block leading-none">{label}</span>
        <span className="mt-1 block truncate text-sm font-normal text-foreground">
          {entry.title}
        </span>
      </span>
      {direction === "next" ? (
        <ChevronRightIcon
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:translate-x-0.5"
        />
      ) : null}
    </button>
  )
}

function ComponentView({ entry, previous, next, installCommand, onNavigate }: ComponentViewProps) {
  const doc = getComponentDoc(entry.slug, entry.category)
  const related = (doc.related ?? []).filter((next) => next !== entry.slug).slice(0, 4)
  const hasGuide = MDX_SLUGS.includes(entry.slug)
  const sections = componentDocSections(doc, related.length, hasGuide)
  const [activeSectionId, setActiveSectionId] = useState("")

  /* Stable effect identity for the section list: componentDocSections()
     returns a new array every render, so key on the joined ids (kebab-case,
     no commas) rather than array identity. entry.slug is included so a
     navigation to a page with identical section ids still recomputes. */
  const sectionIdsKey = sections.map((section) => section.id).join(",")

  /* Active-section highlighting (mirrors MdxDoc): the last section whose top
     has passed the sticky-header offset (top-24 = 96px, matching the
     sections' scroll-mt-24), defaulting to the first at the top and forcing
     the last at the bottom of the page. */
  useEffect(() => {
    const ids = sectionIdsKey ? sectionIdsKey.split(",") : []
    if (ids.length === 0) {
      setActiveSectionId("")
      return
    }
    let frame = 0

    const update = () => {
      frame = 0
      const offset = 96
      let current = ids[0]
      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue
        if (element.getBoundingClientRect().top <= offset) current = id
        else break
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8
      ) {
        current = ids[ids.length - 1]
      }
      setActiveSectionId(current)
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [entry.slug, sectionIdsKey])

  /* The hash is the router's state, so in-page jumps scroll programmatically
     instead of assigning location.hash (which would re-route). The hrefs stay
     real anchors for open-in-new-tab and no-JS fallback. */
  function jumpToId(id: string) {
    return (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
    }
  }

  /* One entry per GitHub identity, keeping each person's latest alias:
     the same contributor can appear under several git author names. */
  const credits = COMPONENT_CREDITS[entry.slug] ?? []
  const latestCredits = credits.filter(
    (name, index) =>
      !credits.slice(index + 1).some((other) => githubIdFor(other) === githubIdFor(name)),
  )

  return (
    <article className="w-full pb-6">
      <header className="min-w-0">
        <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {entry.category}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {entry.title}
        </h1>
        {latestCredits.length ? (
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              Contributed by
            </span>
            {latestCredits.map((contributor) => {
              const githubId = githubIdFor(contributor)
              const showName = contributor.trim().toLowerCase() !== githubId.toLowerCase()
              return (
                <span key={githubId} className="inline-flex items-center gap-1.5">
                  <ContributorAvatar name={contributor} size={20} />
                  {showName ? (
                    <span className="text-xs font-normal text-foreground">{contributor}</span>
                  ) : null}
                  <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                    @{githubId}
                  </span>
                </span>
              )
            })}
            {COMPONENT_CREATED_AT[entry.slug] ? (
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                · created{" "}
                {new Date(`${COMPONENT_CREATED_AT[entry.slug]}T00:00:00`).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
              </span>
            ) : null}
          </div>
        ) : null}
        <p className="mt-3 max-w-[62ch] text-[0.95rem] leading-relaxed font-normal text-muted-foreground">
          {entry.description}
        </p>
        {/* Meta lives here as one compact telemetry line (category is the
            eyebrow above), keeping the xl rail to navigation only. */}
        <p className="mt-2 font-dotmatrix text-[0.65rem] break-all text-muted-foreground">
          {`src/components/ui/${entry.slug}.tsx · React 19 · Base UI · tokens`}
        </p>
      </header>

      {/* Preview first: the stage is the page's primary content. */}
      <div className="mt-8 min-w-0">
        <DemoFrame entry={entry} />
      </div>

      {/* One compact install row under the preview, with the two utility
          links that used to live in the desktop rail. */}
      <div className="mt-6 flex max-w-2xl flex-col gap-2">
        <InstallBar command={installCommand} className="w-full" />
        <div className="flex flex-wrap items-center gap-x-6">
          <a href="#component-docs" onClick={jumpToId("component-docs")} className={UTILITY_LINK}>
            Guidance
            <ArrowDown size={14} weight="light" aria-hidden />
          </a>
          <a
            href={`https://github.com/Aethlon/Kumi-UI/issues/new?title=${encodeURIComponent(`[${entry.slug}] `)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={UTILITY_LINK}
          >
            <GithubLogo size={14} weight="light" aria-hidden />
            Request feature / report bug
            <ArrowUpRight size={12} weight="light" aria-hidden />
          </a>
        </div>
      </div>

      {/* Docs layout. Below xl this is the original single column capped at
          max-w-4xl. At xl the prose column holds a readable 72ch measure
          (the Usage code block stretches to that full column width) and a
          sticky right rail carries navigation only: the On-this-page
          anchors and the Related links (hidden inline at xl in
          ComponentDocs). It is the ONE toc at xl — MdxDoc's own guide TOC
          aside is suppressed inside #component-docs by a scoped rule in
          index.css. Meta is the compact line under the page header. */}
      <div
        id="component-docs"
        className="min-w-0 scroll-mt-24 xl:grid xl:grid-cols-[minmax(0,72ch)_17rem] xl:items-start xl:justify-between xl:gap-10"
      >
        <div className="min-w-0 max-w-4xl xl:max-w-none">
          <ComponentDocs slug={entry.slug} entry={entry} doc={doc} onNavigate={onNavigate} />
        </div>

        <aside
          aria-label="Component documentation rail"
          className="sticky top-24 hidden max-h-[calc(100svh-8rem)] min-w-0 overflow-y-auto border-l border-border/30 pb-2 pl-5 xl:block"
        >
          <p className="text-micro">On this page</p>
          <nav aria-label="On this page" className="mt-2 flex flex-col">
            {sections.map((section) => {
              const isActiveSection = activeSectionId === section.id
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActiveSection ? "true" : undefined}
                  onClick={(event) => {
                    jumpToId(section.id)(event)
                    setActiveSectionId(section.id)
                  }}
                  className={cn(
                    "relative flex min-h-11 items-center rounded-md px-2 text-sm font-normal outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted motion-reduce:transition-none",
                    isActiveSection ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1/2 left-0 h-4 w-px -translate-y-1/2 bg-foreground transition-opacity duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      isActiveSection ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {section.title}
                </a>
              )
            })}
          </nav>

          {related.length > 0 ? (
            <>
              <p className="text-micro mt-8">Related</p>
              <nav aria-label="Related components" className="mt-2 flex flex-col">
                {related.map((slug) => {
                  const relatedEntry = DEMO_BY_SLUG.get(slug)
                  return (
                    <a
                      key={slug}
                      href={`/components/${slug}`}
                      onClick={(event) => {
                        event.preventDefault()
                        onNavigate(slug)
                      }}
                      className="group flex min-h-11 flex-col justify-center rounded-md px-2 py-1.5 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted motion-reduce:transition-none"
                    >
                      <span className="text-sm font-normal text-foreground">
                        {relatedEntry?.title ?? slug}
                      </span>
                      <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                        {relatedEntry?.category ?? slug}
                      </span>
                    </a>
                  )
                })}
              </nav>
            </>
          ) : null}
        </aside>
      </div>

      {/* End-of-page pagination for large screens. Phones get the sticky bar
          below instead, so the footer never has to be scrolled into view. */}
      <nav
        aria-label="Component pages"
        className="mt-12 hidden grid-cols-2 gap-3 border-t border-border/40 pt-6 lg:grid"
      >
        {previous ? (
          <PageStep entry={previous} direction="previous" onNavigate={onNavigate} />
        ) : (
          <span aria-hidden />
        )}
        {next ? (
          <PageStep
            entry={next}
            direction="next"
            onNavigate={onNavigate}
            className="col-start-2"
          />
        ) : null}
      </nav>

      {/* Fixed nav is portalled to <body> so the page-transition transform
          on the surrounding motion div cannot become its containing block. */}
      {createPortal(
        <nav
          aria-label="Component pagination"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border/40 bg-background pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
          <div className="grid grid-cols-2 divide-x divide-border/40">
            {previous ? (
              <PageStep entry={previous} direction="previous" onNavigate={onNavigate} />
            ) : (
              <span aria-hidden />
            )}
            {next ? (
              <PageStep entry={next} direction="next" onNavigate={onNavigate} />
            ) : (
              <span aria-hidden />
            )}
          </div>
        </nav>,
        document.body,
      )}
    </article>
  )
}

/* Memoized: every prop is a stable object/string from the catalog maps
   except onNavigate, which Viewer now passes as a stable useCallback.
   Shell state (sheet drag, palette, sidebar) re-renders Viewer often and
   must not re-render the whole component page each time. */
const MemoComponentView = memo(ComponentView)

export { MemoComponentView as ComponentView }
