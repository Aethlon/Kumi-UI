import { cn } from "@kumi/utils"

function DiffViewer({
  code,
  filename,
  className,
}: {
  code: string
  filename?: string
  className?: string
}) {
  const rawLines = code.replace(/\n$/, "").split("\n")
  let oldNo = 0
  let newNo = 0
  let added = 0
  let removed = 0

  const rows = rawLines.map((line, index) => {
    if (line.startsWith("@@")) {
      const match = line.match(/@@\s+-(\d+)(?:,\d+)?\s+\+(\d+)/)
      if (match) {
        oldNo = Number(match[1])
        newNo = Number(match[2])
      }
      return { kind: "hunk" as const, text: line, oldNo: null, newNo: null, key: index }
    }
    if (line.startsWith("+")) {
      added += 1
      const row = { kind: "add" as const, text: line.slice(1), oldNo: null, newNo: newNo++, key: index }
      return row
    }
    if (line.startsWith("-")) {
      removed += 1
      const row = { kind: "del" as const, text: line.slice(1), oldNo: oldNo++, newNo: null, key: index }
      return row
    }
    const row = { kind: "ctx" as const, text: line.startsWith(" ") ? line.slice(1) : line, oldNo: oldNo++, newNo: newNo++, key: index }
    return row
  })

  return (
    <div
      data-slot="diff-viewer"
      className={cn(
        "w-full max-w-xl overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)] motion-safe:s02-dialog-in",
        className,
      )}
    >
      {filename ? (
        <div className="flex items-center gap-3 px-4 pt-3">
          <span className="truncate text-sm font-normal text-foreground">{filename}</span>
          <span className="ml-auto font-dotmatrix text-xs">
            <span className="text-rx-emerald">+{added}<span className="sr-only"> added</span></span>{" "}
            <span className="text-rx-rose">−{removed}<span className="sr-only"> removed</span></span>
          </span>
        </div>
      ) : null}
      <pre className="s02-list-in overflow-x-auto overscroll-x-contain px-2 py-3 font-dotmatrix text-xs leading-relaxed">
        {rows.map((row) =>
          row.kind === "hunk" ? (
            <div key={row.key} data-kind="hunk" className="px-2 py-1 text-muted-foreground">
              {row.text}
            </div>
          ) : (
            <div
              key={row.key}
              data-kind={row.kind}
              className={cn(
                "flex items-center gap-2 rounded px-2 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                row.kind === "add" && "bg-rx-emerald/10",
                row.kind === "del" && "bg-rx-rose/10",
              )}
            >
              <span aria-hidden className="w-8 shrink-0 text-right text-muted-foreground/60 select-none">
                {row.oldNo ?? ""}
              </span>
              <span aria-hidden className="w-8 shrink-0 text-right text-muted-foreground/60 select-none">
                {row.newNo ?? ""}
              </span>
              <span
                aria-hidden
                className={cn(
                  "w-3 shrink-0 text-center select-none",
                  row.kind === "add" && "text-rx-emerald",
                  row.kind === "del" && "text-rx-rose",
                )}
              >
                {row.kind === "add" ? "+" : row.kind === "del" ? "−" : ""}
              </span>
              <code
                className={cn(
                  row.kind === "ctx" ? "text-muted-foreground" : "text-foreground",
                )}
              >
                {row.text || " "}
              </code>
            </div>
          ),
        )}
      </pre>
    </div>
  )
}

export { DiffViewer }
