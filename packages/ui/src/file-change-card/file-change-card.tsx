import type * as React from "react"
import { FileIcon as File, FileCodeIcon as FileCode, FileTextIcon as FileText } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { fileChangeCardVariants, type FileChangeCardVariantProps } from "./file-change-card.variants"
import type { FileChangeCardProps, FileChangeStatus } from "./file-change-card.types"

const STATUS_LABEL: Record<FileChangeStatus, string> = {
  added: "added",
  modified: "modified",
  deleted: "deleted",
  renamed: "renamed",
}

const STATUS_TONE: Record<FileChangeStatus, string> = {
  added: "bg-rx-emerald/12 text-rx-emerald ring-rx-emerald/25",
  modified: "bg-rx-sky/12 text-rx-sky ring-rx-sky/25",
  deleted: "bg-rx-rose/12 text-rx-rose ring-rx-rose/25",
  renamed: "bg-rx-amber/12 text-rx-amber ring-rx-amber/25",
}

function iconForPath(path: string) {
  if (/\.(md|mdx|txt)$/.test(path)) return <FileText size={16} weight="light" aria-hidden />
  if (/\.(ts|tsx|js|jsx|css|json)$/.test(path)) return <FileCode size={16} weight="light" aria-hidden />
  return <File size={16} weight="light" aria-hidden />
}

function FileChangeCard({
  path,
  status = "modified",
  additions = 0,
  deletions = 0,
  language,
  selected = false,
  onSelect,
  onClick,
  variant,
  density,
  className,
  ...props
}: FileChangeCardProps & FileChangeCardVariantProps) {
  const basename = path.split("/").pop() ?? path
  const dir = path.slice(0, Math.max(0, path.length - basename.length))

  const body = (
    <>
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted/70 text-muted-foreground">
        {iconForPath(path)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-normal text-foreground">{basename}</span>
        <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
          {dir || path}
          {language ? ` · ${language}` : ""}
        </span>
      </span>
      <Badge variant="outline" className={cn("shrink-0 font-dotmatrix text-[0.65rem] ring-1", STATUS_TONE[status])}>
        {STATUS_LABEL[status]}
      </Badge>
      <span className="flex shrink-0 items-center gap-1">
        <Badge variant="secondary" className="border-transparent bg-rx-emerald/15 font-dotmatrix text-[0.65rem] text-rx-emerald">
          <span key={`add-${additions}`} className="s02-check-pop inline-block motion-reduce:animate-none">+{additions}</span>
        </Badge>
        <Badge variant="secondary" className="border-transparent bg-rx-rose/15 font-dotmatrix text-[0.65rem] text-rx-rose">
          <span key={`del-${deletions}`} className="s02-check-pop inline-block motion-reduce:animate-none">−{deletions}</span>
        </Badge>
      </span>
    </>
  )

  const classes = cn(
    fileChangeCardVariants({ variant, density }),
    selected && "border-border/60 bg-accent/60",
    className,
  )

  if (onSelect) {
    return (
      <button
        type="button"
        data-slot="file-change-card"
        data-selected={selected}
        aria-pressed={selected}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        onClick={(event) => {
          onClick?.(event as unknown as React.MouseEvent<HTMLDivElement>)
          onSelect(path)
        }}
        className={cn(
          classes,
          "flex min-h-11 items-center gap-3 text-left transition-[background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-safe:hover:-translate-y-px motion-reduce:transition-none",
        )}
      >
        {body}
      </button>
    )
  }

  return (
    <div data-slot="file-change-card" data-selected={selected} className={cn(classes, "flex min-h-11 items-center gap-3")} onClick={onClick} {...props}>
      {body}
    </div>
  )
}

export { FileChangeCard }
