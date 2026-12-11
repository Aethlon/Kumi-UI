import {
  ArrowUpRightIcon as ArrowUpRight,
  DownloadSimpleIcon as DownloadSimple,
  FileTextIcon as FileText,
  FolderIcon as Folder,
  ImageIcon,
  LinkIcon as Link,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../hover-card/hover-card"
import { previewPanelVariants, type PreviewPanelVariantProps } from "./preview-panel.variants"
import type { PreviewPanelKind, PreviewPanelProps } from "./preview-panel.types"

const KIND_ICON: Record<PreviewPanelKind, typeof FileText> = {
  link: Link,
  file: FileText,
  image: ImageIcon,
  folder: Folder,
}

function PreviewPanel({
  kind = "file",
  title = "Untitled",
  url,
  description,
  sizeLabel,
  modifiedLabel,
  triggerLabel,
  align = "center",
  side = "bottom",
  open,
  defaultOpen,
  onOpenChange,
  onOpen,
  onDownload,
  className,
  variant,
  size = "md",
  ...props
}: PreviewPanelProps & PreviewPanelVariantProps) {
  const Icon = KIND_ICON[kind]
  const width = size === "sm" ? "w-64" : size === "lg" ? "w-96" : "w-80"
  return (
    <div data-slot="preview-panel" className={cn(previewPanelVariants({ variant, size }), className)} {...props}>
      <HoverCard open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <HoverCardTrigger render={<Button variant="link" size="sm" />}>
          <Icon weight="light" aria-hidden="true" />
          <span className="max-w-44 truncate">{triggerLabel ?? title}</span>
        </HoverCardTrigger>
        <HoverCardContent
          align={align}
          side={side}
          className={cn(
            width,
            "max-w-[calc(100vw-1.5rem)] rounded-2xl border border-border/35 bg-popover p-3 shadow-[var(--shadow-card)]",
            "max-h-[var(--available-height)] overflow-y-auto overscroll-contain max-sm:pb-[max(1rem,env(safe-area-inset-bottom))]",
            "origin-(--transform-origin) motion-reduce:animate-none",
            // HoverCard ships pop-tier motion; retarget it to the menu tier
            // (docs/OVERLAY-INTERACTION.md §6) with plain longhands - no
            // !important, so the global reduced-motion collapse still wins.
            "data-open:[animation-name:s02-menu-in] data-closed:[animation-name:s02-menu-out] data-closed:[animation-duration:var(--duration-menu-exit)]",
            "max-sm:[&_button]:min-h-11"
          )}
        >
          <div className="flex items-start gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted text-muted-foreground">
              <Icon weight="light" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-normal text-foreground">{title}</p>
              {url ? <p className="truncate font-dotmatrix text-xs text-brand">{url}</p> : null}
            </div>
          </div>
          {description ? <p className="mt-2.5 text-sm font-normal text-muted-foreground">{description}</p> : null}
          {sizeLabel || modifiedLabel ? (
            <p className="mt-2.5 border-t border-border/35 pt-2.5 font-dotmatrix text-xs text-muted-foreground">
              {[sizeLabel ? "SIZE / " + sizeLabel : null, modifiedLabel ? "MODIFIED / " + modifiedLabel : null].filter(Boolean).join("  -  ")}
            </p>
          ) : null}
          <div className="mt-2.5 flex justify-end gap-1.5">
            <Button size="sm" variant="secondary" onClick={onOpen}>
              <ArrowUpRight weight="light" aria-hidden="true" data-icon="inline-start" /> Open
            </Button>
            {onDownload ? (
              <Button size="sm" variant="ghost" onClick={onDownload}>
                <DownloadSimple weight="light" aria-hidden="true" data-icon="inline-start" /> Download
              </Button>
            ) : null}
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  )
}

export { PreviewPanel }
