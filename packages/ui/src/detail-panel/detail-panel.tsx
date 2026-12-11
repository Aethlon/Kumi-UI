import { CopyIcon as Copy } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { detailPanelVariants, type DetailPanelVariantProps } from "./detail-panel.variants"
import type { DetailPanelProps } from "./detail-panel.types"

function DetailPanel({
  title = "Details",
  description,
  status,
  icon,
  fields,
  emptyLabel = "No details recorded.",
  primaryActionLabel,
  secondaryActionLabel,
  onPrimary,
  onSecondary,
  onCopy,
  className,
  variant,
  size = "md",
  ...props
}: DetailPanelProps & DetailPanelVariantProps) {
  const rows = fields ?? []
  return (
    <section data-slot="detail-panel" aria-label={title} className={cn(detailPanelVariants({ variant, size }), className)} {...props}>
      <div className="flex items-start gap-2.5">
        {icon ? <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted text-muted-foreground">{icon}</span> : null}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          {description ? <p className="text-sm font-normal text-muted-foreground">{description}</p> : null}
        </div>
        {status ? <Badge variant="outline">{status}</Badge> : null}
      </div>
      {rows.length ? (
        <dl className="flex flex-col">
          {rows.map((field) => (
            <div key={field.id} className="flex items-center justify-between gap-3 border-b border-border/35 py-2 last:border-b-0 last:pb-0">
              <dt className="text-sm font-normal text-muted-foreground">{field.label}</dt>
              <dd className="flex min-w-0 items-center gap-1.5">
                <span className="min-w-0 text-right">
                  <span className="block truncate text-sm font-normal text-foreground">{field.value}</span>
                  {field.meta ? <span className="block font-dotmatrix text-xs text-muted-foreground">{field.meta}</span> : null}
                </span>
                {onCopy ? (
                  <Button type="button" variant="ghost" size="icon-xs" className="max-sm:size-11" aria-label={"Copy " + field.label} onClick={() => onCopy(field.value, field)}>
                    <Copy weight="light" aria-hidden="true" />
                  </Button>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      )}
      {primaryActionLabel || secondaryActionLabel ? (
        <div className="flex flex-wrap justify-end gap-1.5 border-t border-border/35 pt-3">
          {secondaryActionLabel ? <Button type="button" size="sm" variant="ghost" className="max-sm:h-11" onClick={onSecondary}>{secondaryActionLabel}</Button> : null}
          {primaryActionLabel ? <Button type="button" size="sm" className="max-sm:h-11" onClick={onPrimary}>{primaryActionLabel}</Button> : null}
        </div>
      ) : null}
    </section>
  )
}

export { DetailPanel }
