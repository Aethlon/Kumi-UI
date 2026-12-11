import { useEffect, useMemo, useRef, useState } from "react"

import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CheckIcon as Check,
  CopyIcon as Copy,
  LinkIcon as Link,
  ShuffleIcon as Shuffle,
} from "@kumi/icons"

import { Button } from "@kumi/ui/button"
import { cn } from "@kumi/utils"

import { CodeBlock } from "../CodeBlock"
import {
  BrandThemeControls,
  MenuControls,
  ModeToggle,
  RampPicker,
  ShapeControls,
  TokenRows,
} from "./create/Controls"
import { Preview } from "./create/Preview"
import {
  DEFAULT_STATE,
  activeBrandThemeId,
  activeRampId,
  applyBrandTheme,
  applyRamp,
  decodeStateFromHash,
  encodeStateToHash,
  generateCss,
  generateJson,
  previewVars,
  randomizeState,
  type BuilderState,
  type RandomizeLocks,
  type TokenDef,
} from "./create/theme"

/*
 * Theme builder — a full /create workspace in the shadcn-create shape,
 * rebuilt on Kumi semantics. Left controls edit the thirteen editable
 * semantic values (both modes), the right stage renders real components
 * under a scoped variable map, and the export is a paste-ready stylesheet.
 * State also rides in the URL hash (#t=…) so a theme shares as a link.
 */

type CopyKind = "css" | "link" | null
type ExportTab = "css" | "json"

function initialState(): BuilderState {
  if (typeof window !== "undefined") {
    const decoded = decodeStateFromHash(window.location.hash)
    if (decoded) return decoded
  }
  return structuredClone(DEFAULT_STATE)
}

export function Create() {
  const [state, setState] = useState<BuilderState>(initialState)
  const [copied, setCopied] = useState<CopyKind>(null)
  /* Shuffle locks are session-only (like shadcn's picker locks) — they
     never ride in the shareable hash. */
  const [locks, setLocks] = useState<RandomizeLocks>({})
  const [exportTab, setExportTab] = useState<ExportTab>("css")
  const copyTimer = useRef<number | null>(null)

  const vars = useMemo(() => previewVars(state), [state])
  const css = useMemo(() => generateCss(state), [state])
  const json = useMemo(() => generateJson(state), [state])

  /* Keep the shareable hash in step with the controls. replaceState —
     no history entries, no scroll, and the path router is untouched. */
  useEffect(() => {
    try {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${encodeStateToHash(state)}`,
      )
    } catch {
      /* history unavailable (sandboxed frame) — the builder still works */
    }
  }, [state])

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
    },
    [],
  )

  async function copyText(kind: Exclude<CopyKind, null>, text: string) {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const area = document.createElement("textarea")
      area.value = text
      area.style.position = "fixed"
      area.style.opacity = "0"
      document.body.appendChild(area)
      area.select()
      document.execCommand("copy")
      area.remove()
    }
    setCopied(kind)
    if (copyTimer.current) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(null), 1600)
  }

  function setToken(key: TokenDef["key"], hex: string) {
    setState((prev) => ({
      ...prev,
      [prev.mode]: { ...prev[prev.mode], [key]: hex },
    }))
  }

  function reset() {
    setState(structuredClone(DEFAULT_STATE))
  }

  const transition =
    "transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"

  return (
    <article className="pb-24">
      {/* Header — title left, builder actions right (shadcn designer shape) */}
      <header className="flex flex-col gap-6 border-b border-border/40 pb-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 max-w-2xl">
          <p className="text-micro">Foundations</p>
          <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tighter text-foreground sm:text-5xl">
            Theme builder
          </h1>
          <p className="mt-5 max-w-[62ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
            Edit the semantic ladder, shape and type — the stage renders real
            Kumi components under your values, and the export below is a
            paste-ready stylesheet for both modes.
          </p>
          <p className="mt-6 font-dotmatrix text-xs tracking-wide text-muted-foreground">
            13 editable tokens · 7 brand themes · dark + light · hash-shared
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 lg:pt-2">
          <ModeToggle mode={state.mode} onChange={(mode) => setState((p) => ({ ...p, mode }))} />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            title="Shuffle unlocked groups — lock Brand, Reactive or Radius first to keep them"
            onClick={() => setState((prev) => randomizeState(prev, locks))}
            className={cn("min-h-11 gap-1.5 px-3 sm:min-h-8", transition)}
          >
            <Shuffle size={16} weight="light" aria-hidden />
            Randomize
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={reset}
            className={cn("min-h-11 gap-1.5 px-3 sm:min-h-8", transition)}
          >
            <ArrowCounterClockwise size={16} weight="light" aria-hidden />
            Reset
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              copyText(
                "link",
                `${window.location.origin}${window.location.pathname}${encodeStateToHash(state)}`,
              )
            }
            className={cn("min-h-11 gap-1.5 px-3 sm:min-h-8", transition)}
          >
            {copied === "link" ? (
              <Check size={16} weight="light" aria-hidden />
            ) : (
              <Link size={16} weight="light" aria-hidden />
            )}
            <span className="font-dotmatrix text-xs">
              {copied === "link" ? "Link copied" : "Copy link"}
            </span>
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => copyText("css", css)}
            className={cn("min-h-11 gap-1.5 px-3 sm:min-h-8", transition)}
          >
            {copied === "css" ? (
              <Check size={16} weight="light" aria-hidden />
            ) : (
              <Copy size={16} weight="light" aria-hidden />
            )}
            <span className="font-dotmatrix text-xs">
              {copied === "css" ? "CSS copied" : "Copy CSS"}
            </span>
          </Button>
          <span aria-live="polite" className="sr-only">
            {copied === "css"
              ? "Theme CSS copied to clipboard"
              : copied === "link"
                ? "Shareable link copied to clipboard"
                : ""}
          </span>
        </div>
      </header>

      {/* Workspace -------------------------------------------------- */}
      <div className="mt-10 grid items-start gap-10 xl:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] xl:gap-10">
        {/* Preview — first in the DOM so it sits above the controls on
            small screens; sticky on the right at xl. */}
        <div className="min-w-0 order-first xl:order-last xl:sticky xl:top-24">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-micro">Live preview</p>
            <p className="font-dotmatrix text-[0.6rem] text-muted-foreground tabular-nums">
              {state.mode} · r {state.radius.toFixed(3).replace(/\.?0+$/, "")}rem ·{" "}
              {state.fontId}
            </p>
          </div>
          <div className="mt-3">
            <Preview state={state} vars={vars} />
          </div>
          <p className="mt-3 text-sm leading-relaxed font-normal text-muted-foreground">
            Real components under a scoped variable map — every token you
            edit retints this stage instantly, and nothing leaks into the
            rest of the docs.
          </p>
        </div>

        {/* Controls — the customizer card column */}
        <div className="min-w-0 rounded-2xl border border-border/35 bg-card p-4 sm:p-6">
          <div className="flex flex-col gap-8">
            <section>
              <div className="flex items-center gap-3">
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  00
                </span>
                <h3 className="text-sm font-normal text-foreground">Start from a ramp</h3>
              </div>
              <p className="mt-2 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
                Re-seeds the neutral ladder in both modes. Brand and reactive
                hues stay yours.
              </p>
              <div className="mt-4">
                <RampPicker
                  activeId={activeRampId(state)}
                  onApply={(ramp) => setState((prev) => applyRamp(prev, ramp))}
                />
              </div>
            </section>

            <BrandThemeControls
              activeId={activeBrandThemeId(state)}
              brandLocked={locks.brand === true}
              onToggleBrandLock={() => setLocks((prev) => ({ ...prev, brand: !prev.brand }))}
              onApply={(theme) => setState((prev) => applyBrandTheme(prev, theme))}
            />

            <TokenRows
              state={state}
              onToken={setToken}
              reactiveLocked={locks.reactive === true}
              onToggleReactiveLock={() =>
                setLocks((prev) => ({ ...prev, reactive: !prev.reactive }))
              }
            />
            <ShapeControls
              state={state}
              onRadius={(radius) => setState((prev) => ({ ...prev, radius }))}
              onFont={(fontId) => setState((prev) => ({ ...prev, fontId }))}
              onDensity={(density) => setState((prev) => ({ ...prev, density }))}
              radiusLocked={locks.radius === true}
              onToggleRadiusLock={() => setLocks((prev) => ({ ...prev, radius: !prev.radius }))}
            />
            <MenuControls
              state={state}
              onMenuColor={(menuColor) => setState((prev) => ({ ...prev, menuColor }))}
              onMenuAccent={(menuAccent) => setState((prev) => ({ ...prev, menuAccent }))}
            />
          </div>
        </div>
      </div>

      {/* Export ----------------------------------------------------- */}
      <section className="mt-24">
        <div className="flex items-baseline gap-4">
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">10</span>
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Export
          </h2>
          <span aria-hidden className="hidden h-px flex-1 bg-border/40 sm:block" />
        </div>
        <p className="mt-3 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
          Both modes, computed from the controls above — the thirteen
          editable values lead each block and the rest is derived the way
          the semantic layer derives it. Paste it after{" "}
          <code className="font-dotmatrix text-xs text-foreground">@kumi/tokens</code>{" "}
          in your own stylesheet, switch to JSON tokens for a machine-readable
          copy of the same state, or share the builder link instead.
        </p>
        <div className="mt-8 inline-flex rounded-lg bg-muted p-0.5" role="group" aria-label="Export format">
          {(
            [
              { id: "css", label: "CSS variables" },
              { id: "json", label: "JSON tokens" },
            ] as { id: ExportTab; label: string }[]
          ).map((option) => {
            const active = exportTab === option.id
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setExportTab(option.id)}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-md px-3 font-dotmatrix text-xs tracking-wider uppercase transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-8",
                  active
                    ? "bg-background text-foreground shadow-[var(--shadow-surface)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            )
          })}
        </div>
        <div className="mt-4">
          <CodeBlock
            label={exportTab === "css" ? "css" : "json"}
            code={exportTab === "css" ? css : json}
          />
        </div>
      </section>
    </article>
  )
}
