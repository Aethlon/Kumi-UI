"use client"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { auditTableVariants, type AuditTableVariantProps } from "./audit-table.variants"
import type { AuditResult, AuditTableProps } from "./audit-table.types"

const RESULT_TONE: Record<AuditResult, string> = {
  success: "bg-rx-emerald/12 text-rx-emerald",
  failure: "bg-rx-rose/12 text-rx-rose",
  denied: "bg-rx-amber/12 text-rx-amber",
}

const RESULT_FALLBACK: Record<AuditResult, string> = { success: "Success", failure: "Failure", denied: "Denied" }

/**
 * AuditTable — actor/action/time records with an outcome badge. Result tones
 * use reactive telemetry tokens on the shared Badge primitive; timestamps
 * render in dotmatrix so scans stay aligned.
 */
function AuditTable({
  className,
  variant,
  entries = [],
  caption,
  labels,
  emptyMessage,
  ...props
}: AuditTableProps & AuditTableVariantProps) {
  const resultLabel = (result: AuditResult) =>
    result === "success" ? (labels?.success ?? RESULT_FALLBACK.success)
    : result === "failure" ? (labels?.failure ?? RESULT_FALLBACK.failure)
    : (labels?.denied ?? RESULT_FALLBACK.denied)

  return (
    <div
      data-slot="audit-table"
      className={cn(auditTableVariants({ variant }), "overflow-x-auto overscroll-contain", className)}
      {...props}
    >
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            <TableHead>{labels?.time ?? "Time"}</TableHead>
            <TableHead>{labels?.actor ?? "Actor"}</TableHead>
            <TableHead>{labels?.action ?? "Action"}</TableHead>
            <TableHead>{labels?.target ?? "Target"}</TableHead>
            <TableHead data-align="right">{labels?.result ?? "Result"}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5}>{emptyMessage ?? "No audit records."}</TableCell>
            </TableRow>
          ) : (
            entries.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell className="font-dotmatrix">{entry.time}</TableCell>
                <TableCell className="text-foreground">{entry.actor}</TableCell>
                <TableCell className="whitespace-normal">{entry.action}</TableCell>
                <TableCell className="whitespace-normal">{entry.target ?? "\u2014"}</TableCell>
                <TableCell data-align="right">
                  {entry.result ? (
                    <Badge variant="outline" className={cn("border-transparent font-dotmatrix uppercase", RESULT_TONE[entry.result])}>
                      {resultLabel(entry.result)}
                    </Badge>
                  ) : (
                    "\u2014"
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { AuditTable }
