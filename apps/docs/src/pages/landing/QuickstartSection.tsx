import { useState } from "react"
import { ArrowRightIcon as ArrowRight, CheckIcon as Check, CopyIcon as Copy } from "@kumi/icons"

import { Button } from "@kumi/ui/button"
import { cn } from "@kumi/utils"

import { navigate } from "../../route"
import { SyntaxCode } from "../../SyntaxCode"
import { QUICKSTART_CODE, QUICKSTART_STEPS } from "./landingData"
import {
  CopyCommand,
  LANDING_CONTAINER,
  LANDING_PAD,
  LANDING_SECTION,
  Reveal,
  SectionHeader,
} from "./shared"

export function QuickstartSection() {
  const [copiedSnippet, setCopiedSnippet] = useState(false)

  function copyCode() {
    navigator.clipboard?.writeText(QUICKSTART_CODE).catch(() => {})
    setCopiedSnippet(true)
    window.setTimeout(() => setCopiedSnippet(false), 1800)
  }

  return (
    <section aria-label="Quickstart" className={LANDING_SECTION}>
      <div className={cn(LANDING_CONTAINER, LANDING_PAD)}>
        <SectionHeader
          index="04"
          eyebrow="Quickstart"
          title="Running locally in three commands."
          description="Install the library, open the docs app, or scaffold a component that follows the same folder contract as every other one."
          action={
            <Button size="sm" onClick={() => navigate("installation")} className="min-h-11 gap-1.5">
              Installation guide
              <ArrowRight size={13} weight="light" aria-hidden />
            </Button>
          }
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <ol className="divide-y divide-border/30 border-y border-border/30">
              {QUICKSTART_STEPS.map((step) => (
                <li key={step.code} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                      {step.code}
                    </span>
                    <h3 className="text-base font-normal text-foreground">{step.title}</h3>
                  </div>
                  <p className="mt-2 max-w-[48ch] text-sm leading-relaxed font-normal text-muted-foreground">
                    {step.detail}
                  </p>
                  <div className="mt-3">
                    <CopyCommand command={step.command} label={step.title} />
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm font-normal text-muted-foreground">
              Prefer copying one component? Use the registry command in the proof strip
              above, or the button on any component page.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="overflow-hidden rounded-2xl border border-border/35 bg-card">
              <div className="flex items-center justify-between gap-3 border-b border-border/30 px-4 py-2.5">
                <span className="font-dotmatrix text-xs text-muted-foreground">app/console.tsx</span>
                <button
                  type="button"
                  onClick={copyCode}
                  aria-label="Copy example TSX"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:min-h-9"
                >
                  {copiedSnippet ? (
                    <>
                      <Check size={13} weight="light" aria-hidden />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} weight="light" aria-hidden />
                      Copy
                    </>
                  )}
                  <span aria-live="polite" className="sr-only">
                    {copiedSnippet ? "Copied to clipboard" : ""}
                  </span>
                </button>
              </div>
              <div className="overflow-x-auto p-4 sm:p-5">
                <SyntaxCode code={QUICKSTART_CODE} language="tsx" showLineNumbers />
              </div>
            </div>
            <p className="mt-4 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
              ThemeProvider defaults to dark — the obsidian ladder, no configuration needed.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
