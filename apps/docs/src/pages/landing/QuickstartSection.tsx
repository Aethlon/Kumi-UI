import { useState } from "react"
import { ArrowRight, Copy } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { navigate } from "../../route"
import { SyntaxCode } from "../../SyntaxCode"
import {
  PACKAGE_MANAGERS,
  QUICKSTART_CODE,
  type PackageManager,
} from "./landingData"

export function QuickstartSection() {
  const [pm, setPm] = useState<PackageManager>("npm")
  const [copiedCmd, setCopiedCmd] = useState(false)
  const [copiedSnippet, setCopiedSnippet] = useState(false)

  const currentPm = PACKAGE_MANAGERS.find((p) => p.value === pm) ?? PACKAGE_MANAGERS[0]

  function copyCommand() {
    navigator.clipboard?.writeText(currentPm.command).catch(() => {})
    setCopiedCmd(true)
    window.setTimeout(() => setCopiedCmd(false), 1600)
  }

  function copyCode() {
    navigator.clipboard?.writeText(QUICKSTART_CODE).catch(() => {})
    setCopiedSnippet(true)
    window.setTimeout(() => setCopiedSnippet(false), 1600)
  }

  return (
    <section
      aria-label="Quickstart installation"
      className="border-b border-border/30 bg-background py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1380px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 font-dotmatrix text-xs text-muted-foreground uppercase">
            <span className="text-foreground">03</span>
            <span aria-hidden className="h-px w-5 bg-border/60" />
            <span>Drop-in integration</span>
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Install once. Import only what you ship.
          </h2>
          <p className="mt-3 max-w-[50ch] text-base leading-relaxed font-normal text-muted-foreground">
            Tree-shakeable ESM modules, Tailwind CSS v4 tokens, and built-in
            dark/light ThemeProvider out of the box.
          </p>

          <div className="mt-7 rounded-xl border border-border/35 bg-card p-3">
            <div className="flex items-center justify-between gap-2 border-b border-border/25 pb-2">
              <div role="tablist" aria-label="Package manager" className="inline-flex gap-1">
                {PACKAGE_MANAGERS.map((entry) => (
                  <button
                    key={entry.value}
                    type="button"
                    role="tab"
                    aria-selected={pm === entry.value}
                    onClick={() => setPm(entry.value)}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-dotmatrix text-xs transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                      pm === entry.value
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>

              <Button
                size="xs"
                variant="ghost"
                onClick={copyCommand}
                aria-label="Copy CLI command"
                className="gap-1.5 font-dotmatrix text-[0.65rem]"
              >
                {copiedCmd ? <CheckIcon className="size-3" /> : <Copy size={12} weight="light" />}
                {copiedCmd ? "Copied" : "Copy"}
              </Button>
            </div>

            <pre className="mt-2.5 overflow-x-auto px-1 font-dotmatrix text-sm text-foreground">
              <span className="text-muted-foreground">$ </span>
              {currentPm.command}
            </pre>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="sm" onClick={() => navigate("installation")} className="gap-1.5">
              Read installation guide
              <ArrowRight size={13} weight="light" aria-hidden />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => navigate("theming")}
            >
              Theming & tokens
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-border/35 bg-card">
            <div className="flex items-center justify-between gap-3 border-b border-border/30 px-4 py-2.5">
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                app/console.tsx
              </span>
              <Button
                size="xs"
                variant="ghost"
                onClick={copyCode}
                aria-label="Copy example TSX"
                className="gap-1.5 font-dotmatrix text-[0.65rem]"
              >
                {copiedSnippet ? <CheckIcon className="size-3" /> : <Copy size={12} weight="light" />}
                {copiedSnippet ? "Copied" : "Copy"}
              </Button>
            </div>
            <div className="p-4 sm:p-5">
              <SyntaxCode code={QUICKSTART_CODE} language="tsx" showLineNumbers />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
