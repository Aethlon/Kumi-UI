import { useEffect, useState, type MouseEvent } from "react"
import { createPortal } from "react-dom"
import { ArrowDown, ArrowUpRight, Copy, GithubLogo } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { ComponentDocs } from "./ComponentDocs.tsx"
import { getComponentDoc } from "./componentDocsData.ts"
import type { DemoEntry } from "./demos"
import { DemoFrame } from "./DemoFrame"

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
   390px, so it breaks anywhere on phones and ellipsises on wider rows —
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

const UTILITY_LINK =
  "inline-flex min-h-10 items-center gap-1.5 text-sm font-normal text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"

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
      <header className="min-w-0">
        <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {entry.category}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {entry.title}
        </h1>
        <p className="mt-3 max-w-[62ch] text-[0.95rem] leading-relaxed font-normal text-muted-foreground">
          {entry.description}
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
          <a href="#component-docs" onClick={jumpToDocs} className={UTILITY_LINK}>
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

      <div
        id="component-docs"
        className="min-w-0 max-w-4xl scroll-mt-24"
      >
        <ComponentDocs
          slug={entry.slug}
          entry={entry}
          doc={getComponentDoc(entry.slug, entry.category)}
          onNavigate={onNavigate}
        />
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
