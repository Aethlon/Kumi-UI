import { useEffect, useState, type ReactNode } from "react"
import { Copy } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

import { ComponentDocs } from "./ComponentDocs.tsx"
import { getComponentDoc } from "./componentDocsData.ts"
import type { DemoEntry } from "./demos"
import { DemoFrame } from "./DemoFrame"

/* Guidance moved here from DemoFrame's foot section: on xl it lives in the
   sticky rail, below the stage it stacks under it via DOM order. */
interface ComponentViewProps {
  entry: DemoEntry
  previous?: DemoEntry
  next?: DemoEntry
  installCommand: string
  onNavigate: (slug: string) => void
}

/* Copyable install bar — same treatment as the Viewer's former
   InstallCommand, extracted so the header and the rail share it. */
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
      <code className="min-w-0 overflow-x-auto font-dotmatrix text-xs whitespace-nowrap text-foreground">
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

function RailCard({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]">
      <h2 className="text-base font-semibold text-foreground">{title}</h2>
      <div className="mt-2">{children}</div>
    </section>
  )
}

function ComponentView({ entry, previous, next, installCommand, onNavigate }: ComponentViewProps) {
    /* Hairline under the H1 sweeps in on mount (width tween only). */
  const [hairlineIn, setHairlineIn] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setHairlineIn(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <article className="w-full pb-6">
      {/* Component pages are dedicated stages: the viewer <main> goes full
          width for this route, so the stage and rail simply fill it. */}
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-10">
        <div className="min-w-0">
          <p className="text-micro">{entry.category}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {entry.title}
          </h1>
          <span
            aria-hidden
            className={cn(
              "mt-3 block h-px bg-border transition-[width] duration-[var(--duration-enter)] ease-[var(--ease-smooth)]",
              hairlineIn ? "w-16" : "w-0",
            )}
          />
          <p className="mt-2 max-w-2xl text-base font-normal text-muted-foreground">
            {entry.description}
          </p>

          <InstallBar command={installCommand} className="mt-3" />

          <div className="mt-5 sm:mt-6">
            <DemoFrame entry={entry} />
          </div>

          <ComponentDocs
            slug={entry.slug}
            entry={entry}
            doc={getComponentDoc(entry.slug, entry.category)}
            onNavigate={onNavigate}
          />
        </div>

        <aside
          aria-label="Component guidance"
          className="flex flex-col gap-3 xl:sticky xl:top-20 xl:self-start"
        >
          <RailCard title="About">
            <p className="text-sm font-normal text-muted-foreground">
              {entry.description}
            </p>
          </RailCard>

          <RailCard title="Install">
            <InstallBar command={installCommand} />
            <p className="mt-2 text-sm font-normal text-muted-foreground">
              From the @kumi registry — copies the component source into
              your project, styled entirely with design tokens.
            </p>
          </RailCard>

          <RailCard title="Meta">
            <dl className="grid gap-3">
              <div>
                <dt className="text-micro">Category</dt>
                <dd className="mt-1.5 text-sm font-normal text-foreground">
                  {entry.category}
                </dd>
              </div>
              <div>
                <dt className="text-micro">File</dt>
                <dd className="mt-1.5 font-dotmatrix text-sm text-foreground">
                  {entry.slug}.tsx
                </dd>
              </div>
              <div>
                <dt className="text-micro">Dependencies</dt>
                <dd className="mt-1.5 text-sm font-normal text-muted-foreground">
                  Included in @kumi/components — token-driven, no extra
                  runtime deps beyond React.
                </dd>
              </div>
            </dl>
          </RailCard>
        </aside>
      </div>

      <nav className="mt-6 flex items-center justify-between gap-4">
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
