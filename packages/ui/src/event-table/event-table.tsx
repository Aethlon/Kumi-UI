"use client"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { eventTableVariants, type EventTableVariantProps } from "./event-table.variants"
import type { EventKind, EventTableProps } from "./event-table.types"

const KIND_TONE: Record<EventKind, string> = {
  created: "bg-rx-emerald/12 text-rx-emerald",
  updated: "bg-rx-sky/12 text-rx-sky",
  deleted: "bg-rx-rose/12 text-rx-rose",
  deploy: "bg-rx-violet/12 text-rx-violet",
  system: "bg-rx-amber/12 text-rx-amber",
  message: "bg-rx-cyan/12 text-rx-cyan",
}

/**
 * EventTable — a domain event stream as rows: time, kind badge, summary
 * (title + optional detail) and actor. `newestFirst` reverses array order;
 * timestamps are display strings and are never parsed.
 */
function EventTable({
  className,
  variant,
  events = [],
  newestFirst = false,
  kindLabels,
  caption,
  labels,
  emptyMessage,
  ...props
}: EventTableProps & EventTableVariantProps) {
  const visible = newestFirst ? [...events].reverse() : events
  return (
    <div data-slot="event-table" className={cn(eventTableVariants({ variant }), className)} {...props}>
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            <TableHead>{labels?.time ?? "Time"}</TableHead>
            <TableHead>{labels?.event ?? "Event"}</TableHead>
            <TableHead>{labels?.summary ?? "Summary"}</TableHead>
            <TableHead>{labels?.actor ?? "Actor"}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody key={visible.length} className="s02-list-in">
          {visible.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4}>{emptyMessage ?? "No events."}</TableCell>
            </TableRow>
          ) : (
            visible.map((event) => (
              <TableRow key={event.id}>
                <TableCell className="font-dotmatrix">{event.time}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("border-transparent font-dotmatrix uppercase", KIND_TONE[event.kind])}>
                    {kindLabels?.[event.kind] ?? event.kind}
                  </Badge>
                </TableCell>
                <TableCell className="min-w-48 whitespace-normal">
                  <span className="block text-foreground">{event.title}</span>
                  {event.detail ? <span className="mt-0.5 block text-xs text-muted-foreground">{event.detail}</span> : null}
                </TableCell>
                <TableCell>{event.actor ?? "\u2014"}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { EventTable }
