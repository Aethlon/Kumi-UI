import * as React from "react"

import { cn } from "@kumi/utils"

function Card({
  className,
  size = "default",
  onMouseMove,
  children,
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty("--card-mx", `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty("--card-my", `${event.clientY - rect.top}px`)
    onMouseMove?.(event)
  }

  return (
    <div
      data-slot="card"
      data-size={size}
      onMouseMove={handleMouseMove}
      className={cn(
        "group/card relative flex min-w-0 flex-col gap-(--card-spacing) overflow-hidden rounded-2xl bg-card py-(--card-spacing) text-sm font-normal text-card-foreground shadow-[var(--shadow-card)] transition-[transform,translate,box-shadow] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] [--card-spacing:--spacing(4)] motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[var(--shadow-modal)] motion-safe:focus-within:-translate-y-0.5 motion-safe:focus-within:shadow-[var(--shadow-modal)] motion-reduce:transition-none has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-2xl *:[img:last-child]:rounded-b-2xl",
        className
      )}
      {...props}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover/card:opacity-100 group-focus-within/card:opacity-100 motion-reduce:transition-none"
        style={{
          background:
            "radial-gradient(240px circle at var(--card-mx, 50%) var(--card-my, 50%), color-mix(in oklab, var(--foreground) 5%, transparent), transparent 70%)",
        }}
      />
    </div>
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-2xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-lg font-normal tracking-tight text-foreground group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm font-normal text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-2xl bg-muted/50 p-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
