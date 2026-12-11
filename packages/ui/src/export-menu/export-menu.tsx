import {
  DownloadSimpleIcon as DownloadSimple,
  FileCsvIcon as FileCsv,
  FileImageIcon as FileImage,
  FilePdfIcon as FilePdf,
  FileTextIcon as FileText,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { exportMenuVariants, type ExportMenuVariantProps } from "./export-menu.variants"
import type { ExportMenuItem, ExportMenuProps } from "./export-menu.types"

const DEFAULT_ITEMS: ExportMenuItem[] = [
  { id: "csv", label: "Export as CSV", meta: "CSV", icon: <FileCsv size={16} weight="light" aria-hidden /> },
  { id: "json", label: "Export as JSON", meta: "JSON", icon: <FileText size={16} weight="light" aria-hidden /> },
  { id: "pdf", label: "Export as PDF", meta: "PDF", icon: <FilePdf size={16} weight="light" aria-hidden /> },
  { id: "image", label: "Export as image", meta: "PNG", icon: <FileImage size={16} weight="light" aria-hidden /> },
]

function ExportMenu({
  items,
  triggerLabel = "Export",
  ariaLabel = "Open export menu",
  align = "end",
  onSelect,
  className,
  variant,
  size,
  ...props
}: ExportMenuProps & ExportMenuVariantProps) {
  const all = items ?? DEFAULT_ITEMS
  const buttonSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "default"
  const buttonVariant = variant === "quiet" ? "ghost" : variant === "panel" ? "secondary" : "outline"

  return (
    <div data-slot="export-menu" className={cn(exportMenuVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant={buttonVariant} size={buttonSize} disabled={all.length === 0} />}
          aria-label={ariaLabel}
        >
          <DownloadSimple size={16} weight="light" aria-hidden />
          <span className="max-w-32 truncate">{triggerLabel}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="min-w-52 max-w-[calc(100vw-1.5rem)] overscroll-contain [&_[data-slot=dropdown-menu-item]]:active:bg-accent [&_[data-slot=dropdown-menu-item]]:active:text-foreground max-sm:[&_[data-slot=dropdown-menu-item]]:min-h-11">
          <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">EXPORT</DropdownMenuLabel>
          {all.length === 0 ? (
            <p className="px-2 py-1.5 text-sm font-normal text-muted-foreground">No formats available</p>
          ) : (
            all.map((item) => (
              <DropdownMenuItem key={item.id} disabled={item.disabled} onClick={() => onSelect?.(item.id, item)}>
                {item.icon}
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {item.meta ? (
                  <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
                    {item.meta}
                  </span>
                ) : null}
              </DropdownMenuItem>
            ))
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { ExportMenu }
