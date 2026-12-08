import { useEffect, useState, type MouseEvent, type ReactNode } from "react"
import { ArrowDown, Copy } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { ComponentDocs } from "./ComponentDocs.tsx"
import { getComponentDoc } from "./componentDocsData.ts"
import type { DemoEntry } from "./demos"
import { DemoFrame } from "./DemoFrame"

/* Editorial page: a header (category, title, description, install),
   the stage, then the docs — with a borderless rail beside them on xl.
   On smaller screens the rail stacks directly under the stage
   (header and stage come first in the grid) and the install command
   rides in the header instead of the rail, so it never shows twice. */
interface ComponentViewProps {
  entry: DemoEntry
  previous?: DemoEntry
  next?: DemoEntry
  installCommand: string
  onNavigate: (slug: string) => void
}

/* Copyable install bar — same treatment as the Viewer's former
   InstallCommand, shared by the header (below xl) and the rail (xl). */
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
    <div className={cn("flex items-center gap-2 rounded-lg bg-muted/50 px-2.5 py-1.5", className)}>
      <span className="font-dotmatrix text-xs text-muted-foreground">$</span>
      <code className="min-w-0 flex-1 overflow-x-auto font-dotmatrix text-xs break-all text-foreground sm:whitespace-nowrap">
        {command}
      </code>
      <Button
        variant="ghost"
        size="icon-xs"
        className="ml-auto shrink-0"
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
      <div className="grid grid-cols-[minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_16rem] xl:gap-x-10">
        <header className="min-w-0 xl:col-start-1 xl:row-start-1">
          <p className="text-sm font-normal text-muted-foreground">{entry.category}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {entry.title}
          </h1>
          <p className="mt-3 max-w-[62ch] text-[0.95rem] font-normal leading-relaxed text-muted-foreground">
            {entry.description}
          </p>

          {/* Below xl the rail stacks under the stage, so the install
              command lives here — first thing after the description. */}
          <InstallBar command={installCommand} className="mt-5 max-w-lg xl:hidden" />
        </header>

        <div className="mt-6 min-w-0 border-t border-border/40 pt-5 xl:col-start-1 xl:row-start-2">
          <DemoFrame entry={entry} />

          <p className="mt-4 flex items-baseline justify-between gap-4 border-t border-border/40 pt-3 text-[0.7rem] text-muted-foreground">
            <span className="font-dotmatrix">{entry.slug}</span>
            <span>Preview</span>
          </p>
        </div>

        <aside
          aria-label="Component guidance"
          className="mt-8 flex min-w-0 flex-col gap-6 xl:col-start-2 xl:row-span-3 xl:row-start-1 xl:mt-0 xl:self-start xl:sticky xl:top-24 xl:gap-8"
        >
          <RailSection title="Install" className="hidden xl:block">
            <InstallBar command={installCommand} />
            <p className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">
              From the @kumi registry — copies the component source into
              your project, styled entirely with design tokens.
            </p>
          </RailSection>

          <RailSection
            srTitle="About"
            className="border-t border-border/40 pt-5"
          >
            <p className="text-sm font-normal leading-relaxed text-muted-foreground">
              {entry.description}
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
                <p className="mt-1 text-xs font-normal leading-relaxed text-muted-foreground">
                  Token-driven, no extra runtime deps beyond React.
                </p>
              </div>
            </dl>
          </RailSection>

          <RailSection className="border-t border-border/40 pt-5">
            <a
              href="#component-docs"
              onClick={jumpToDocs}
              className="inline-flex items-center gap-1.5 text-sm font-normal text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              Docs
              <ArrowDown size={14} weight="light" aria-hidden />
            </a>
          </RailSection>
        </aside>

        <div id="component-docs" className="min-w-0 scroll-mt-24 xl:col-start-1 xl:row-start-3">
          <ComponentDocs
            slug={entry.slug}
            entry={entry}
            doc={getComponentDoc(entry.slug, entry.category)}
            onNavigate={onNavigate}
          />
        </div>
      </div>

      <nav className="mt-12 flex justify-between gap-4 border-t border-border/40 pt-5">
        {previous ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate(previous.slug)}
          >
            <ChevronLeftIcon />
            {previous.title}
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate(next.slug)}
          >
            {next.title}
            <ChevronRightIcon />
          </Button>
        ) : (
          <span />
        )}
      </nav>
    </article>
  )
}

export { ComponentView }
