"use client"

import * as React from "react"

import { cn } from "@kumi/utils"

/*
 * Table primitives — borderless matte surface, hairline row rules only where
 * a divider is semantically required. Rows are 40px tall (denser than a card
 * list), data cells tabular, and the container owns horizontal scrolling so a
 * wide table never widens the page.
 */

function Table({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<"table"> & { containerClassName?: string }) {
  return (
    <div
      data-slot="table-container"
      className={cn(
        "relative w-full max-w-full overflow-x-auto overscroll-x-contain",
        containerClassName,
      )}
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "[&_tr]:border-b [&_tr]:border-border/40 [&_tr:hover]:bg-transparent",
        className,
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        "[&>tr]:border-b [&>tr]:border-border/30 [&>tr:last-child]:border-0",
        className,
      )}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t border-border/40 font-normal [&>tr]:border-0 [&>tr:hover]:bg-transparent",
        className,
      )}
      {...props}
    />
  )
}

function TableRow({ className, onClick, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      data-interactive={onClick ? true : undefined}
      onClick={onClick}
      className={cn(
        "group/row relative transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/30 focus-within:bg-muted/30 data-[state=selected]:bg-brand/10 data-[state=selected]:hover:bg-brand/10 motion-reduce:transition-none",
        onClick && "cursor-pointer active:bg-accent/60",
        className,
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-9 px-3 text-left align-middle text-micro font-normal whitespace-nowrap transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none [&:has(button)]:hover:text-foreground [&:has([role=checkbox])]:w-8 [&:has([role=checkbox])]:pr-0 [&[data-align=right]]:text-right",
        className,
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-3 py-2.5 align-middle text-sm font-normal whitespace-nowrap text-muted-foreground tabular-nums [&[data-align=right]]:text-right [&:has([role=checkbox])]:w-8 [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "mt-3 text-xs font-normal text-muted-foreground",
        className,
      )}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
