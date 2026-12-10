import { cn } from "@kumi/utils"

import { Separator } from "../separator/separator"

import { appFooterVariants, type AppFooterVariantProps } from "./app-footer.variants"
import type { AppFooterProps } from "./app-footer.types"

function AppFooter({
  brand,
  description,
  status,
  copyright,
  version,
  navLabel = "Footer",
  surface,
  size,
  className,
  children,
  ...props
}: AppFooterProps & AppFooterVariantProps) {
  const hasTopRow = Boolean(brand || description || status)
  const hasBottomRow = Boolean(copyright || version)

  return (
    <footer
      data-slot="app-footer"
      className={cn(appFooterVariants({ surface, size }), className)}
      {...props}
    >
      <div className="mx-auto grid w-full max-w-6xl gap-8">
        {hasTopRow ? (
          <div data-slot="app-footer-top" className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 flex-col gap-1.5">
              {brand ? (
                <div data-slot="app-footer-brand" className="text-base font-normal text-foreground">
                  {brand}
                </div>
              ) : null}
              {description ? (
                <p data-slot="app-footer-description" className="max-w-md text-sm font-normal text-muted-foreground">
                  {description}
                </p>
              ) : null}
            </div>
            <div
              data-slot="app-footer-status"
              data-empty={status ? undefined : "true"}
              className="grid shrink-0 grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] data-[empty=true]:grid-rows-[0fr] data-[empty=true]:opacity-0 motion-reduce:transition-none"
            >
              <div className="flex min-h-0 flex-wrap items-center gap-2 overflow-hidden">
                {status}
              </div>
            </div>
          </div>
        ) : null}
        {children ? (
          <nav data-slot="app-footer-nav" aria-label={navLabel} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {children}
          </nav>
        ) : null}
        {hasBottomRow ? (
          <>
            <Separator data-slot="app-footer-separator" />
            <div data-slot="app-footer-bottom" className="flex flex-col gap-2 text-sm font-normal text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              {copyright ? <p>{copyright}</p> : <span />}
              {version ? (
                <span className="font-dotmatrix text-xs text-muted-foreground">{version}</span>
              ) : null}
            </div>
          </>
        ) : null}
      </div>
    </footer>
  )
}

export { AppFooter }
