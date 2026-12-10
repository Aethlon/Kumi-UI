import { SearchIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import {
  appHeaderNavLinkVariants,
  appHeaderVariants,
  type AppHeaderNavLinkVariantProps,
  type AppHeaderVariantProps,
} from "./app-header.variants"
import type {
  AppHeaderActionsProps,
  AppHeaderBrandProps,
  AppHeaderMetaProps,
  AppHeaderNavLinkProps,
  AppHeaderNavProps,
  AppHeaderProps,
  AppHeaderSearchProps,
} from "./app-header.types"

function AppHeaderBrand({ className, ...props }: AppHeaderBrandProps) {
  return (
    <div
      data-slot="app-header-brand"
      className={cn("flex min-w-0 shrink-0 items-center gap-2.5", className)}
      {...props}
    />
  )
}

function AppHeaderNav({ className, ...props }: AppHeaderNavProps) {
  return (
    <nav
      data-slot="app-header-nav"
      className={cn("hidden min-w-0 items-center gap-1 md:flex", className)}
      {...props}
    />
  )
}

function AppHeaderNavLink({
  active = false,
  className,
  ...props
}: AppHeaderNavLinkProps & AppHeaderNavLinkVariantProps) {
  return (
    <a
      data-slot="app-header-nav-link"
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      className={cn(appHeaderNavLinkVariants({ active }), className)}
      {...props}
    />
  )
}

function AppHeaderSearch({ className, ...props }: AppHeaderSearchProps) {
  return (
    <div
      data-slot="app-header-search"
      role="search"
      className={cn("relative hidden w-40 shrink-0 sm:block lg:w-56", className)}
    >
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground"
      />
      <Input type="search" className="h-8 min-h-8 pl-8 pointer-coarse:min-h-11" {...props} />
    </div>
  )
}

function AppHeaderMeta({ className, ...props }: AppHeaderMetaProps) {
  return (
    <div
      data-slot="app-header-meta"
      className={cn(
        "hidden shrink-0 font-dotmatrix text-xs text-muted-foreground lg:block",
        className,
      )}
      {...props}
    />
  )
}

function AppHeaderActions({ className, ...props }: AppHeaderActionsProps) {
  return (
    <div
      data-slot="app-header-actions"
      className={cn("flex shrink-0 items-center gap-2", className)}
      {...props}
    />
  )
}

function AppHeader({
  className,
  variant,
  sticky,
  brand,
  title,
  subtitle,
  nav,
  navLabel = "Primary",
  search,
  actions,
  meta,
  children,
  ...props
}: AppHeaderProps & AppHeaderVariantProps) {
  return (
    <header
      data-slot="app-header"
      className={cn(appHeaderVariants({ variant, sticky }), className)}
      {...props}
    >
      <div className="flex h-14 w-full min-w-0 items-center gap-3 px-4 sm:gap-4 sm:px-6">
        {brand ??
          (title ? (
            <AppHeaderBrand>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold tracking-tight text-foreground">
                  {title}
                </span>
                {subtitle ? (
                  <span className="hidden truncate text-xs font-normal text-muted-foreground sm:block">
                    {subtitle}
                  </span>
                ) : null}
              </span>
            </AppHeaderBrand>
          ) : null)}
        {nav ? (
          <AppHeaderNav aria-label={navLabel} className="flex-1">
            {nav}
          </AppHeaderNav>
        ) : children ? (
          <div className="flex min-w-0 flex-1 items-center gap-1">{children}</div>
        ) : (
          <div className="min-w-0 flex-1" aria-hidden="true" />
        )}
        {search ? (
          <div data-slot="app-header-search-slot" className="hidden min-w-0 shrink-0 sm:block">
            {search}
          </div>
        ) : null}
        {meta ? <AppHeaderMeta>{meta}</AppHeaderMeta> : null}
        {actions ? <AppHeaderActions className="ml-auto">{actions}</AppHeaderActions> : null}
      </div>
    </header>
  )
}

export {
  AppHeader,
  AppHeaderActions,
  AppHeaderBrand,
  AppHeaderMeta,
  AppHeaderNav,
  AppHeaderNavLink,
  AppHeaderSearch,
}
