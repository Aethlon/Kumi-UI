import * as React from "react"
import { GitBranch } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

interface TerminalLine {
  type: "command" | "output" | "error"
  text: string
}

function Terminal({
  title = "Terminal",
  lines,
  className,
  user = "jenit",
  host = "kumi",
  cwd = "~/grid",
  branch = "main",
  tab,
  exitCode,
  showCursor = true,
}: {
  title?: string
  lines: TerminalLine[]
  className?: string
  user?: string
  host?: string
  cwd?: string
  branch?: string
  tab?: string
  exitCode?: number
  showCursor?: boolean
}) {
  const bodyRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines])

  const resolvedExitCode =
    exitCode ?? (lines.some((line) => line.type === "error") ? 1 : 0)
  const tabLabel =
    tab ??
    (title.includes("—")
      ? title.split("—").pop()?.trim() || "zsh"
      : "zsh")

  const prompt = (
    <span aria-hidden className="shrink-0 text-brand">
      {user}@{host}
      <span className="text-brand/70"> {cwd}</span>
    </span>
  )

  /* Forced-dark terminal: #0B0B0D is the one allowed hardcode, with semantic
     vars remapped on the root to stay legible on it. */
  return (
    <div
      data-slot="terminal"
      className={cn(
        "w-full max-w-xl overflow-hidden rounded-2xl bg-[#0B0B0D] text-foreground shadow-[var(--shadow-card)] [--border:oklch(1_0_0_/_12%)] [--foreground:var(--s02-ghost)] [--muted-foreground:var(--s02-smoke)] [--brand:var(--s02-teal)] [--rx-rose:var(--s02-rx-rose)] [--rx-amber:var(--s02-rx-amber)] [--rx-emerald:var(--s02-rx-emerald)]",
        className,
      )}
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-border/40 bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)] px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-rx-rose" />
          <span className="size-2.5 rounded-full bg-rx-amber" />
          <span className="size-2.5 rounded-full bg-rx-emerald" />
        </span>
        <p className="min-w-0 truncate text-center font-dotmatrix text-xs text-foreground/80">
          {title}
        </p>
        <span className="inline-flex items-center gap-1.5 justify-self-end rounded-md bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)] px-2 py-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="size-1.5 rounded-full bg-brand" />
          {tabLabel}
        </span>
      </div>

      <div
        ref={bodyRef}
        data-slot="terminal-body"
        className="max-h-64 overflow-y-auto px-4 py-3 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]"
      >
        <div
          role="log"
          aria-label={title}
          className="flex flex-col gap-1 font-dotmatrix text-xs leading-relaxed"
        >
          {lines.map((line, index) => (
            <div key={index} className="flex min-w-0 gap-2.5">
              {line.type === "command" ? (
                <>
                  {prompt}
                  <span aria-hidden className="shrink-0 text-foreground/60">
                    $
                  </span>
                </>
              ) : null}
              <code
                className={cn(
                  "min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]",
                  line.type === "command" &&
                    "font-medium text-foreground",
                  line.type === "output" && "text-muted-foreground",
                  line.type === "error" && "text-rx-rose",
                )}
              >
                {line.text}
              </code>
            </div>
          ))}
          {showCursor ? (
            <div aria-hidden className="flex items-center gap-2.5">
              {prompt}
              <span className="shrink-0 text-foreground/60">$</span>
              <span className="s02-breathe inline-block h-[1em] w-[0.55em] bg-foreground" />
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border/40 bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-4 py-2">
        <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-brand/10 px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-brand">
          <GitBranch size={11} weight="light" />
          {branch}
        </span>
        <div className="flex items-center gap-3 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span>
            EXIT{" "}
            <span
              className={
                resolvedExitCode !== 0 ? "text-rx-rose" : "text-foreground"
              }
            >
              {resolvedExitCode}
            </span>
          </span>
          <span aria-hidden className="h-3 w-px bg-border" />
          <span>{lines.length} LINES</span>
        </div>
      </div>
    </div>
  )
}

export { Terminal }
export type { TerminalLine }
