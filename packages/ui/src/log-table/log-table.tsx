"use client"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { logTableVariants, type LogTableVariantProps } from "./log-table.variants"
import type { LogLevel, LogTableProps } from "./log-table.types"

const LEVEL_TONE: Record<LogLevel, string> = {
  trace: "bg-rx-violet/12 text-rx-violet",
  debug: "bg-muted text-muted-foreground",
  info: "bg-rx-sky/12 text-rx-sky",
  warn: "bg-rx-amber/12 text-rx-amber",
  error: "bg-rx-rose/12 text-rx-rose",
}

/**
 * LogTable — timestamped log lines with a level badge per row. Filtering
 * (by level, source or text) stays with the caller, who passes a filtered
 * `entries` array; the table itself is a pure, scroll-safe projection.
 */
function LogTable({
  className,
  variant,
  entries = [],
  levelLabels,
  caption,
  labels,
  emptyMessage,
  ...props
}: LogTableProps & LogTableVariantProps) {
  return (
    <div data-slot="log-table" className={cn(logTableVariants({ variant }), className)} {...props}>
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            <TableHead>{labels?.time ?? "Time"}</TableHead>
            <TableHead>{labels?.level ?? "Level"}</TableHead>
            <TableHead>{labels?.source ?? "Source"}</TableHead>
            <TableHead>{labels?.message ?? "Message"}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="s02-list-in">
          {entries.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4}>{emptyMessage ?? "No log entries."}</TableCell>
            </TableRow>
          ) : (
            entries.map((entry) => (
              <TableRow
                key={entry.id}
                data-level={entry.level}
                className="transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
              >
                <TableCell className="font-dotmatrix">{entry.time}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("border-transparent font-dotmatrix uppercase", LEVEL_TONE[entry.level])}>
                    {levelLabels?.[entry.level] ?? entry.level}
                  </Badge>
                </TableCell>
                <TableCell className="font-dotmatrix">{entry.source ?? "\u2014"}</TableCell>
                <TableCell className="whitespace-normal text-foreground">{entry.message}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { LogTable }
