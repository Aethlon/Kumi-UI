import * as React from "react"

import { cn } from "@kumi/utils"

function List({
  className,
  children,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="list"
      className={cn("s02-list-in flex w-full flex-col gap-0.5", className)}
      {...props}
    >
      {children}
    </ul>
  )
}

function ListItem({
  leading,
  title,
  description,
  trailing,
  active = false,
  onClick,
  className,
}: {
  leading?: React.ReactNode
  title: string
  description?: string
  trailing?: React.ReactNode
  active?: boolean
  onClick?: () => void
  className?: string
}) {
  const classes = cn(
    "group/list-item relative flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left outline-none transition-[background-color,color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 before:absolute before:top-1/2 before:left-0 before:h-5 before:w-0.5 before:-translate-y-1/2 before:scale-y-0 before:rounded-full before:bg-brand before:transition-transform before:duration-[var(--duration-layout)] before:ease-[var(--ease-smooth)] motion-reduce:transition-none motion-reduce:before:transition-none",
    onClick && "hover:bg-muted/60 active:bg-accent",
    active ? "bg-muted before:scale-y-100" : "",
    className,
  )
  const content = (
    <>
      {leading ? (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground transition-[transform,background-color,color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover/list-item:scale-105 group-hover/list-item:bg-brand/10 group-hover/list-item:text-brand [&_svg]:size-4">
          {leading}
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block truncate text-sm",
            active ? "font-normal text-foreground" : "font-normal text-foreground",
          )}
        >
          {title}
        </span>
        {description ? (
          <span className="block truncate text-xs font-normal text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      {trailing ? (
        <span className="inline-flex shrink-0 items-center [&_svg]:transition-transform [&_svg]:duration-[var(--duration-micro)] [&_svg]:ease-[var(--ease-snappy)] group-hover/list-item:[&_svg]:translate-x-0.5">
          {trailing}
        </span>
      ) : null}
    </>
  )

  return (
    <li data-slot="list-item">
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          aria-current={active || undefined}
          data-active={active || undefined}
          className={classes}
        >
          {content}
        </button>
      ) : (
        <div data-active={active || undefined} className={classes}>
          {content}
        </div>
      )}
    </li>
  )
}

export { List, ListItem }
