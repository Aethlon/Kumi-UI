import { GitBranchIcon as GitBranch } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { codeFooterVariants, type CodeFooterVariantProps } from "./code-footer.variants"
import type { CodeFooterProps } from "./code-footer.types"

function deriveCount(code: string | undefined, explicit: number | undefined, fallback: (value: string) => number) {
  if (explicit !== undefined) return explicit
  if (code === undefined) return undefined
  return fallback(code)
}

function CodeFooter({
  code,
  lineCount,
  charCount,
  cursorLine = 1,
  cursorColumn = 1,
  language,
  encoding,
  branch,
  status,
  variant,
  density,
  className,
  children,
  ...props
}: CodeFooterProps & CodeFooterVariantProps) {
  const lines = deriveCount(code, lineCount, (value) => (value === "" ? 0 : value.replace(/\n$/, "").split("\n").length))
  const chars = deriveCount(code, charCount, (value) => value.length)

  return (
    <div
      data-slot="code-footer"
      aria-label="Editor status"
      className={cn(codeFooterVariants({ variant, density }), className)}
      {...props}
    >
      <span key={`${cursorLine}:${cursorColumn}`} className="s02-overlay-in" aria-label={`Line ${cursorLine}, column ${cursorColumn}`}>
        Ln {cursorLine}, Col {cursorColumn}
      </span>
      {lines !== undefined ? (
        <span key={`lines-${lines}`} className="s02-overlay-in" aria-label={`${lines} lines`}>
          {lines} {lines === 1 ? "line" : "lines"}
        </span>
      ) : null}
      {chars !== undefined ? (
        <span key={`chars-${chars}`} className="s02-overlay-in" aria-label={`${chars} characters`}>
          {chars} chars
        </span>
      ) : null}
      {language ? <span className="uppercase">{language}</span> : null}
      {encoding ? <span className="uppercase">{encoding}</span> : null}
      {branch ? (
        <span className="inline-flex items-center gap-1">
          <GitBranch size={12} weight="light" aria-hidden />
          {branch}
        </span>
      ) : null}
      {children}
      {status ? <span className="ml-auto inline-flex shrink-0 items-center gap-1.5">{status}</span> : null}
    </div>
  )
}

export { CodeFooter }
