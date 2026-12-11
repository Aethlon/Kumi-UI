import { GitBranchIcon as GitBranch, TerminalIcon as Terminal, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { terminalHeaderVariants, type TerminalHeaderVariantProps } from "./terminal-header.variants"
import type { TerminalHeaderProps, TerminalHeaderStatus } from "./terminal-header.types"

const STATUS_DOT: Record<TerminalHeaderStatus, string> = {
  running: "s02-breathe bg-rx-emerald",
  idle: "bg-muted-foreground/60",
  done: "bg-rx-sky",
  error: "bg-rx-rose",
}

const STATUS_LABEL: Record<TerminalHeaderStatus, string> = {
  running: "Running",
  idle: "Idle",
  done: "Done",
  error: "Error",
}

/*
 * TerminalHeader — the chrome bar of a terminal window: traffic dots,
 * shell icon, title, live status pill, branch and caller actions.
 * The shipped Terminal renders one fixed window; this header is the
 * embeddable bar a consumer composes above their own pane/tabs.
 */
function TerminalHeader({
  title = "Terminal",
  subtitle,
  status,
  statusLabel,
  branch,
  cwd,
  actions,
  onClose,
  closeLabel = "Close terminal",
  variant,
  size,
  className,
  ...props
}: TerminalHeaderProps & TerminalHeaderVariantProps) {
  const meta = subtitle ?? cwd
  return (
    <div
      data-slot="terminal-header"
      data-status={status}
      className={cn(terminalHeaderVariants({ variant, size }), className)}
      {...props}
    >
      <span aria-hidden className="flex shrink-0 items-center gap-1.5">
        <span className="size-2 rounded-full bg-foreground/25" />
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="size-2 rounded-full bg-foreground/10" />
      </span>
      <Terminal aria-hidden size={16} weight="light" className="shrink-0 text-muted-foreground" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-normal text-foreground">{title}</p>
        {meta ? (
          <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">{meta}</p>
        ) : null}
      </div>
      {branch ? (
        <span className="hidden shrink-0 items-center gap-1 rounded-md bg-muted/60 px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground md:inline-flex">
          <GitBranch aria-hidden size={11} weight="light" />
          {branch}
        </span>
      ) : null}
      {status ? (
        <span
          data-slot="terminal-header-status"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-muted/60 px-2 py-0.5 font-dotmatrix text-[0.65rem] tracking-wide text-foreground uppercase"
        >
          <span aria-hidden className={cn("size-1.5 rounded-full", STATUS_DOT[status])} />
          {statusLabel ?? STATUS_LABEL[status]}
        </span>
      ) : null}
      {actions ? (
        <div data-slot="terminal-header-actions" className="flex shrink-0 items-center gap-1">
          {actions}
        </div>
      ) : null}
      {onClose ? (
        <button
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11 motion-reduce:transition-none"
        >
          <X aria-hidden size={14} weight="light" />
        </button>
      ) : null}
    </div>
  )
}

export { TerminalHeader }
