import { useEffect, useRef, useState, type ReactNode } from "react"
import { useReducedMotion } from "motion/react"
import { CheckIcon as Check, CopyIcon as Copy } from "@kumi/icons"

import { cn } from "@kumi/utils"

/** One container rhythm for every landing section, the navbar and the footer. */
export const LANDING_CONTAINER = "mx-auto w-full max-w-6xl px-5 sm:px-8"

/** Shared section shell: full-bleed matte surface, closed by one hairline. */
export const LANDING_SECTION = "border-b border-border/30 bg-background"

/** Shared vertical rhythm: 64px on phones, 96px from the sm breakpoint up. */
export const LANDING_PAD = "py-16 sm:py-24"

/**
 * Scroll entrance: content rises once when it enters the viewport.
 * Under reduced motion (or no IntersectionObserver) it renders in its
 * final state immediately — motion never gates content.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode
  className?: string
  delayMs?: number
}) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (reduceMotion) {
      setVisible(true)
      return
    }
    const node = ref.current
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -64px 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduceMotion])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
        visible || reduceMotion
          ? "translate-y-0 opacity-100"
          : "motion-safe:translate-y-4 motion-safe:opacity-0",
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Consistent section header: dotmatrix eyebrow, semibold title, one-line description. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
}: {
  index: string
  eyebrow: string
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
            <span className="text-foreground">{index}</span>
            <span aria-hidden className="h-px w-8 bg-border/35" />
            <span>{eyebrow}</span>
          </p>
          <h2 className="mt-5 max-w-2xl font-sans text-4xl leading-[1.1] font-medium tracking-[-0.025em] text-pretty text-foreground sm:text-[2.75rem]">
            {title}
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed font-normal text-pretty text-muted-foreground sm:text-lg">
            {description}
          </p>
        </div>
        {action}
      </div>
    </Reveal>
  )
}

/** Flat command row with a copy affordance and a polite confirmation. */
export function CopyCommand({
  command,
  label,
  className,
}: {
  command: string
  label: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function copy() {
    navigator.clipboard?.writeText(command).catch(() => {})
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}: ${command}`}
      className={cn(
        "group inline-flex min-h-11 w-full items-center gap-3 rounded-lg border border-border/35 bg-card px-4 py-2 text-left font-dotmatrix text-xs text-foreground transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:border-border/35 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.985] motion-reduce:transition-none sm:text-sm",
        className,
      )}
    >
      <span aria-hidden className="shrink-0 text-muted-foreground">
        $
      </span>
      <span className="min-w-0 flex-1 leading-snug break-words">{command}</span>
      <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-foreground">
        {copied ? (
          <>
            <Check size={14} weight="light" aria-hidden />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy size={14} weight="light" aria-hidden />
            <span className="hidden sm:inline">Copy</span>
          </>
        )}
      </span>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  )
}
