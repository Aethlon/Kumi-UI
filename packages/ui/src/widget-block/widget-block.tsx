import { MoreHorizontalIcon } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import {
  widgetBlockFooterVariants,
  widgetBlockIconTileVariants,
  widgetBlockStatusDotVariants,
  widgetBlockVariants,
  type WidgetBlockVariantProps,
} from "./widget-block.variants"
import type { WidgetBlockProps } from "./widget-block.types"

function WidgetBlock({
  className,
  variant,
  size,
  title,
  subtitle,
  icon,
  status,
  statusLabel,
  actions,
  onAction,
  menuLabel,
  meta,
  disabled,
  children,
  ...props
}: WidgetBlockProps & WidgetBlockVariantProps) {
  const resolvedSize = size ?? "default"
  const hasActions = Boolean(actions?.length)
  const hasStatus = Boolean(status || statusLabel)
  const hasHeader = Boolean(
    icon || title || subtitle || hasStatus || hasActions,
  )
  const overflowLabel =
    menuLabel ??
    (typeof title === "string" && title ? `${title} actions` : "Widget actions")

  return (
    <article
      data-slot="widget-block"
      data-status={status}
      data-size={resolvedSize}
      data-disabled={disabled || undefined}
      className={cn(widgetBlockVariants({ variant, size }), className)}
      {...props}
    >
      {hasHeader ? (
        <div
          data-slot="widget-block-header"
          className="flex min-w-0 items-center gap-2.5"
        >
          {icon ? (
            <span
              data-slot="widget-block-icon"
              aria-hidden="true"
              className={widgetBlockIconTileVariants({ size: resolvedSize })}
            >
              {icon}
            </span>
          ) : null}

          {title || subtitle ? (
            <div className="min-w-0 flex-1">
              {title ? (
                <span className="block truncate text-sm font-normal text-foreground">
                  {title}
                </span>
              ) : null}
              {subtitle ? (
                <span className="mt-0.5 block truncate text-xs font-normal text-muted-foreground">
                  {subtitle}
                </span>
              ) : null}
            </div>
          ) : null}

          {hasStatus ? (
            <span
              data-slot="widget-block-status"
              className="flex shrink-0 items-center gap-1.5"
            >
              {status ? (
                <span
                  aria-hidden="true"
                  className={widgetBlockStatusDotVariants({ tone: status })}
                />
              ) : null}
              {statusLabel ? (
                <Badge
                  variant={status === "error" ? "destructive" : "outline"}
                  className="inline-flex shrink-0 font-dotmatrix"
                >
                  {statusLabel}
                </Badge>
              ) : null}
              {status && !statusLabel ? (
                <span className="sr-only">{status}</span>
              ) : null}
            </span>
          ) : null}

          {hasActions ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    disabled={disabled}
                    aria-label={overflowLabel}
                    className="min-h-11 min-w-11 shrink-0 text-muted-foreground hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-9 sm:min-w-9"
                  />
                }
              >
                <MoreHorizontalIcon aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                {actions?.map((action) => (
                  <DropdownMenuItem
                    key={action.id}
                    disabled={action.disabled}
                    variant={action.destructive ? "destructive" : "default"}
                    onClick={() => {
                      action.onSelect?.()
                      onAction?.(action.id, action)
                    }}
                  >
                    {action.label}
                    {action.shortcut ? (
                      <DropdownMenuShortcut>
                        {action.shortcut}
                      </DropdownMenuShortcut>
                    ) : null}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
        </div>
      ) : null}

      {children ? (
        <div data-slot="widget-block-content" className="min-w-0 flex-1">
          {children}
        </div>
      ) : null}

      {meta ? (
        <footer
          data-slot="widget-block-footer"
          className={widgetBlockFooterVariants({ size: resolvedSize })}
        >
          {meta}
        </footer>
      ) : null}
    </article>
  )
}

export { WidgetBlock }
