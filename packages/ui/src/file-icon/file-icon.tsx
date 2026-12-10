import { cn } from "@kumi/utils"

const EXT_STYLES: Record<string, { label: string; className: string }> = {
  ts: { label: "TS", className: "bg-rx-sky/15 text-rx-sky" },
  tsx: { label: "TSX", className: "bg-rx-sky/15 text-rx-sky" },
  js: { label: "JS", className: "bg-rx-amber/15 text-rx-amber" },
  jsx: { label: "JSX", className: "bg-rx-amber/15 text-rx-amber" },
  py: { label: "PY", className: "bg-rx-emerald/15 text-rx-emerald" },
  rs: { label: "RS", className: "bg-rx-orange/15 text-rx-orange" },
  go: { label: "GO", className: "bg-rx-cyan/15 text-rx-cyan" },
  css: { label: "CSS", className: "bg-rx-violet/15 text-rx-violet" },
  json: { label: "{}", className: "bg-muted text-muted-foreground" },
  md: { label: "MD", className: "bg-rx-rose/15 text-rx-rose" },
  png: { label: "IMG", className: "bg-rx-lime/15 text-rx-lime" },
  jpg: { label: "IMG", className: "bg-rx-lime/15 text-rx-lime" },
  svg: { label: "SVG", className: "bg-rx-teal/15 text-rx-teal" },
  lock: { label: "LOCK", className: "bg-muted text-muted-foreground" },
}

function FileIcon({
  filename,
  className,
}: {
  filename: string
  className?: string
}) {
  const ext = filename.split(".").at(-1)?.toLowerCase() ?? ""
  const style = EXT_STYLES[ext] ?? EXT_STYLES.json
  return (
    <span
      data-slot="file-icon"
      data-ext={ext || undefined}
      aria-hidden
      className={cn(
        "inline-flex h-5 min-w-7 shrink-0 items-center justify-center rounded px-1 font-dotmatrix text-[0.55rem] font-medium tracking-wide transition-[transform,background-color] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none",
        style.className,
        className,
      )}
    >
      {style.label}
    </span>
  )
}

export { FileIcon }
