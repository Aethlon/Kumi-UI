import * as React from "react"
import { FileCode } from "@phosphor-icons/react"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { codeTabVariants, codeTabsVariants, type CodeTabsVariantProps } from "./code-tabs.variants"
import type { CodeTabFile, CodeTabsProps } from "./code-tabs.types"

function CodeTabs({
  files,
  value,
  defaultValue,
  onValueChange,
  onClose,
  ariaLabel = "Open files",
  variant,
  density,
  className,
  ...props
}: CodeTabsProps & CodeTabsVariantProps) {
  const firstEnabled = files.find((file) => !file.disabled)?.id
  const [internalValue, setInternalValue] = React.useState<string | undefined>(defaultValue ?? firstEnabled)
  const activeId = value !== undefined ? value : internalValue
  const tabRefs = React.useRef(new Map<string, HTMLButtonElement>())

  const activate = React.useCallback(
    (id: string, focus = false) => {
      if (value === undefined) setInternalValue(id)
      onValueChange?.(id)
      if (focus) tabRefs.current.get(id)?.focus()
    },
    [onValueChange, value],
  )

  function onKeyDown(event: React.KeyboardEvent) {
    const enabled = files.filter((file) => !file.disabled)
    if (enabled.length === 0) return
    const currentIndex = enabled.findIndex((file) => file.id === activeId)
    let nextIndex: number | undefined
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % enabled.length
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + enabled.length) % enabled.length
    else if (event.key === "Home") nextIndex = 0
    else if (event.key === "End") nextIndex = enabled.length - 1
    if (nextIndex === undefined) return
    event.preventDefault()
    const next = enabled[nextIndex]
    if (next) activate(next.id, true)
  }

  const closeVisible = (file: CodeTabFile) => file.closable ?? Boolean(onClose)

  return (
    <div
      data-slot="code-tabs"
      data-variant={variant ?? "flush"}
      className={cn(codeTabsVariants({ variant, density }), className)}
      {...props}
    >
      <div
        role="tablist"
        aria-label={ariaLabel}
        aria-orientation="horizontal"
        className="flex min-w-max items-end gap-1 empty:hidden"
        onKeyDown={onKeyDown}
      >
        {/* group-data-[variant=…] in the tab variants keys off this wrapper. */}
        <span className="group contents" data-variant={variant ?? "flush"}>
          {files.map((file) => {
            const isActive = file.id === activeId
            return (
              <span key={file.id} className="group inline-flex shrink-0 items-center" data-slot="code-tab">
                <button
                  type="button"
                  role="tab"
                  id={`code-tab-${file.id}`}
                  ref={(node) => {
                    if (node) tabRefs.current.set(file.id, node)
                    else tabRefs.current.delete(file.id)
                  }}
                  aria-selected={isActive}
                  aria-label={`${file.label}${file.language ? `, ${file.language}` : ""}${file.dirty ? ", modified" : ""}`}
                  data-active={isActive || undefined}
                  data-dirty={file.dirty || undefined}
                  disabled={file.disabled}
                  tabIndex={isActive && !file.disabled ? 0 : -1}
                  className={cn(codeTabVariants({ density }), closeVisible(file) && "pr-1")}
                  onClick={() => activate(file.id)}
                >
                  <FileCode size={14} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
                  <span className="max-w-36 truncate">{file.label}</span>
                  {file.dirty ? (
                    <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-amber transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none" />
                  ) : null}
                </button>
                {closeVisible(file) ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Close ${file.label}`}
                    className="mr-0.5 min-h-11 min-w-11 shrink-0 text-muted-foreground transition-[background-color,color,transform,opacity] duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:opacity-100 active:scale-[0.95] motion-reduce:transition-none"
                    onClick={(event) => {
                      event.stopPropagation()
                      onClose?.(file.id)
                    }}
                  >
                    <XIcon size={12} />
                  </Button>
                ) : null}
              </span>
            )
          })}
        </span>
      </div>
      {files.length === 0 ? (
        <p className="px-3 py-2 font-dotmatrix text-xs text-muted-foreground">No files open.</p>
      ) : null}
    </div>
  )
}

export { CodeTabs }
