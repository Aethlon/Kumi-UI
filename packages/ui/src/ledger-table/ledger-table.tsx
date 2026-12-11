"use client"

import { useMemo } from "react"

import { cn } from "@kumi/utils"

import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "../table/table"
import { ledgerTableVariants, type LedgerTableVariantProps } from "./ledger-table.variants"
import type { LedgerTableProps } from "./ledger-table.types"

function formatMoney(amount: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * LedgerTable — debit/credit journal with a computed running balance and a
 * totals footer. Amounts are right-aligned dotmatrix figures; a negative
 * balance renders in the destructive token. Balance = opening + credits \u2212 debits.
 */
function LedgerTable({
  className,
  variant,
  entries = [],
  openingBalance = 0,
  currency = "USD",
  caption,
  labels,
  emptyMessage,
  ...props
}: LedgerTableProps & LedgerTableVariantProps) {
  const computed = useMemo(() => {
    let balance = openingBalance
    return entries.map((entry) => {
      balance += (entry.credit ?? 0) - (entry.debit ?? 0)
      return { entry, balance }
    })
  }, [entries, openingBalance])

  const totalDebit = entries.reduce((sum, entry) => sum + (entry.debit ?? 0), 0)
  const totalCredit = entries.reduce((sum, entry) => sum + (entry.credit ?? 0), 0)
  const closing = openingBalance + totalCredit - totalDebit

  return (
    <div
      data-slot="ledger-table"
      data-entry-count={computed.length}
      data-closing-negative={closing < 0 || undefined}
      className={cn(ledgerTableVariants({ variant }), className)}
      {...props}
    >
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            <TableHead>{labels?.date ?? "Date"}</TableHead>
            <TableHead>{labels?.description ?? "Description"}</TableHead>
            <TableHead>{labels?.account ?? "Account"}</TableHead>
            <TableHead data-align="right">{labels?.debit ?? "Debit"}</TableHead>
            <TableHead data-align="right">{labels?.credit ?? "Credit"}</TableHead>
            <TableHead data-align="right">{labels?.balance ?? "Balance"}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {computed.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6}>{emptyMessage ?? "No entries."}</TableCell>
            </TableRow>
          ) : (
            computed.map(({ entry, balance }) => (
              <TableRow key={entry.id} data-entry-id={entry.id}>
                <TableCell className="font-dotmatrix">{entry.date ?? "\u2014"}</TableCell>
                <TableCell className="whitespace-normal text-foreground">{entry.description}</TableCell>
                <TableCell>{entry.account ?? "\u2014"}</TableCell>
                <TableCell data-align="right" className="font-dotmatrix text-foreground">
                  {entry.debit === undefined ? "\u2014" : formatMoney(entry.debit, currency)}
                </TableCell>
                <TableCell data-align="right" className="font-dotmatrix text-foreground">
                  {entry.credit === undefined ? "\u2014" : formatMoney(entry.credit, currency)}
                </TableCell>
                <TableCell
                  data-align="right"
                  className={cn("font-dotmatrix text-foreground", balance < 0 && "text-destructive")}
                >
                  <span
                    key={balance}
                    className="s02-pop-in inline-block motion-reduce:animate-none"
                  >
                    {balance < 0 ? <span className="sr-only">Negative balance </span> : null}
                    {formatMoney(balance, currency)}
                  </span>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
        {computed.length > 0 ? (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3} className="text-foreground">
                {labels?.total ?? "Totals"}
                {openingBalance !== 0 ? (
                  <span className="ml-2 font-dotmatrix text-muted-foreground">
                    Opening {formatMoney(openingBalance, currency)}
                  </span>
                ) : null}
              </TableCell>
              <TableCell data-align="right" className="font-dotmatrix text-foreground">
                {formatMoney(totalDebit, currency)}
              </TableCell>
              <TableCell data-align="right" className="font-dotmatrix text-foreground">
                {formatMoney(totalCredit, currency)}
              </TableCell>
              <TableCell
                data-align="right"
                className={cn("font-dotmatrix text-foreground", closing < 0 && "text-destructive")}
              >
                <span
                  key={closing}
                  className="s02-pop-in inline-block motion-reduce:animate-none"
                >
                  {closing < 0 ? <span className="sr-only">Negative closing balance </span> : null}
                  {formatMoney(closing, currency)}
                </span>
              </TableCell>
            </TableRow>
          </TableFooter>
        ) : null}
      </Table>
    </div>
  )
}

export { LedgerTable }
