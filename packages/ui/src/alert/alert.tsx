import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 rounded-lg bg-transparent px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "*:[svg]:text-foreground",
        destructive: "*:[svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), "motion-safe:s02-dialog-in", className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-normal text-foreground group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:transition-colors [&_a]:duration-150 [&_a]:ease-[var(--ease-snappy)] [&_a]:hover:text-foreground [&_a]:focus-visible:text-foreground [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-ring/50 [&_a]:focus-visible:outline-none motion-reduce:[&_a]:transition-none",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm font-normal text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:transition-colors [&_a]:duration-150 [&_a]:ease-[var(--ease-snappy)] [&_a]:hover:text-foreground [&_a]:focus-visible:text-foreground [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-ring/50 [&_a]:focus-visible:outline-none motion-reduce:[&_a]:transition-none [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2 right-2", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
