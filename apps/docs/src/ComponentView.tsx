import { useEffect, useState, type MouseEvent, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { ArrowDown, ArrowUpRight, Copy, GithubLogo } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { ComponentDocs } from "./ComponentDocs.tsx"
import { getComponentDoc } from "./componentDocsData.ts"
import type { DemoEntry } from "./demos"
import { DemoFrame } from "./DemoFrame"

/* Editorial page: a header (category, title, description, install),
   the stage, then the docs — with a borderless rail beside them on xl.
   Reading order is linear on small screens: header → stage → guidance →
   meta → prev/next, so nothing repeats and nothing is buried under chrome.
   The install command lives once per breakpoint: in the header below xl,
   in the rail above it. */
interface ComponentViewProps {
  entry: DemoEntry
  previous?: DemoEntry
  next?: DemoEntry
  installCommand: string
  onNavigate: (slug: string) => void
}

/* Copyable install bar. The command may be longer than the viewport at
   390px, so it breaks anywhere on phones and ellipsises on wider rails —
   it never pushes the page sideways. */
function InstallBar({ command, className }: { command: string; className?: string }) {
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
        className="min-w-0 flex-1 overflow-hidden font-dotmatrix text-xs break-all text-foreground sm:whitespace-nowrap sm:text-ellipsis"
      >
        {command}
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

/* Borderless rail section: plain type, separated from its neighbours
   by a hairline the caller adds via className. `srTitle` keeps the
   section labelled for assistive tech without a visible heading. */
function RailSection({
  title,
  srTitle,
  className,
  children,
}: {
  title?: string
  srTitle?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section className={className}>
      {title ? (
        <h2 className="text-sm font-normal text-foreground">{title}</h2>
      ) : srTitle ? (
        <h2 className="sr-only">{srTitle}</h2>
      ) : null}
      <div className={title || srTitle ? "mt-3" : undefined}>{children}</div>
    </section>
  )
}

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
  /* The hash is the router's state, so the Docs jump scrolls in-page
     instead of assigning location.hash (which would re-route). */
  function jumpToDocs(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document
      .getElementById("component-docs")
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
  }

  return (
    <article className="w-full pb-6">
      {/* Component pages are dedicated stages: the viewer <main> goes full
          width for this route, so the stage and rail (16rem) fill it. */}
      <div className="grid grid-cols-[minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_16rem] xl:gap-x-12">
        <header className="min-w-0 xl:col-start-1 xl:row-start-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-micro">{entry.category}</span>
            <span aria-hidden className="text-muted-foreground/40">
              /
            </span>
            <span className="font-dotmatrix text-[0.7rem] text-muted-foreground">
              {entry.slug}.tsx
            </span>
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {entry.title}
          </h1>
          <p className="mt-3 max-w-[62ch] text-[0.95rem] font-normal leading-relaxed text-muted-foreground">
            {entry.description}
          </p>

          {/* Below xl the rail stacks under the stage, so the install
              command lives here — first thing after the description. */}
          <InstallBar
            command={installCommand}
            className="mt-6 w-full max-w-xl xl:hidden"
          />
        </header>

        <div className="mt-8 min-w-0 border-t border-border/40 pt-6 xl:col-start-1 xl:row-start-2">
          <DemoFrame entry={entry} />

          <p className="mt-4 flex items-baseline justify-between gap-4 border-t border-border/40 pt-3">
            <span className="font-dotmatrix text-[0.7rem] text-muted-foreground">
              {entry.slug}
            </span>
            <span className="text-micro">Interactive</span>
          </p>
        </div>

        {/* Guidance comes directly after the stage on phones: the rail's
            meta chrome no longer sits between the reader and the docs. */}
        <div
          id="component-docs"
          className="min-w-0 scroll-mt-24 xl:col-start-1 xl:row-start-3"
        >
          <ComponentDocs
            slug={entry.slug}
            entry={entry}
            doc={getComponentDoc(entry.slug, entry.category)}
            onNavigate={onNavigate}
          />
        </div>

        {/* Desktop rail — install, meta, in-page jump. Sticky beside the
            stage + docs, and hidden entirely below xl. */}
        <aside
          aria-label="Component guidance"
          className="hidden min-w-0 flex-col gap-8 self-start xl:col-start-2 xl:row-span-3 xl:row-start-1 xl:sticky xl:top-24 xl:flex"
        >
          <RailSection title="Install">
            <InstallBar command={installCommand} />
            <p className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">
              From the @kumi registry — copies the component source into
              your project, styled entirely with design tokens.
            </p>
          </RailSection>

          <RailSection title="Meta" className="border-t border-border/40 pt-5">
            <dl>
              <div className="border-t border-border/40 py-3 first:border-t-0 first:pt-0">
                <dt className="text-xs font-normal text-muted-foreground">Category</dt>
                <dd className="mt-1 font-dotmatrix text-sm text-foreground">
                  {entry.category}
                </dd>
              </div>
              <div className="border-t border-border/40 py-3">
                <dt className="text-xs font-normal text-muted-foreground">File</dt>
                <dd className="mt-1 font-dotmatrix text-sm text-foreground">
                  {entry.slug}.tsx
                </dd>
              </div>
              <div className="border-t border-border/40 py-3 last:pb-0">
                <dt className="text-xs font-normal text-muted-foreground">Deps</dt>
                <dd className="mt-1 font-dotmatrix text-sm text-foreground">
                  @kumi/ui
                </dd>
                <p className="mt-1 max-w-[62ch] text-xs font-normal leading-relaxed text-muted-foreground">
                  Token-driven, no extra runtime deps beyond React.
                </p>
              </div>
            </dl>
          </RailSection>

          <RailSection className="flex flex-col gap-1 border-t border-border/40 pt-5">
            <a
              href="#component-docs"
              onClick={jumpToDocs}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-normal text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              Guidance
              <ArrowDown size={14} weight="light" aria-hidden />
            </a>
            <a
              href={`https://github.com/Aethlon/Kumi-UI/issues/new?title=${encodeURIComponent(`[${entry.slug}] `)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-normal text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <GithubLogo size={14} weight="light" aria-hidden />
              Request feature / report bug
              <ArrowUpRight size={12} weight="light" aria-hidden />
            </a>
          </RailSection>
        </aside>

        {/* Colophon after the docs on small screens; the rail carries the
            same facts on xl. Plain definition list, no card. */}
        <div className="mt-12 border-t border-border/40 pt-6 xl:hidden">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <dt className="text-xs font-normal text-muted-foreground">Category</dt>
              <dd className="mt-1 font-dotmatrix text-sm text-foreground">
                {entry.category}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-normal text-muted-foreground">File</dt>
              <dd className="mt-1 font-dotmatrix text-sm text-foreground">
                {entry.slug}.tsx
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs font-normal text-muted-foreground">Package</dt>
              <dd className="mt-1 font-dotmatrix text-sm text-foreground">
                @kumi/ui
              </dd>
            </div>
          </dl>
        </div>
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

export { ComponentView }
