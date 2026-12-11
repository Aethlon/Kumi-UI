import * as React from "react"
import { EyeIcon as Eye, EyeSlashIcon as EyeSlash } from "@kumi/icons"

import { Button } from "../button/button"
import { SearchInput } from "../search-input/search-input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { cn } from "@kumi/utils"

interface EnvVariable {
  key: string
  value: string
  secret?: boolean
}

function maskValue(value: string) {
  return value.length <= 8 ? "••••" : `${value.slice(0, 3)}••••${value.slice(-2)}`
}

function EnvViewer({
  variables,
  title = "Environment",
  className,
}: {
  variables: EnvVariable[]
  title?: string
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const [revealed, setRevealed] = React.useState<Set<string>>(new Set())
  const visible = variables.filter((variable) =>
    variable.key.toLowerCase().includes(query.trim().toLowerCase()),
  )

  function toggle(key: string) {
    setRevealed((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <div
      data-slot="env-viewer"
      className={cn("flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] motion-safe:s02-dialog-in", className)}
    >
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <SearchInput
          value={query}
          onValueChange={setQuery}
          placeholder="Filter keys…"
          className="max-w-48"
        />
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">{visible.length} VARS</span>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-micro">Key</TableHead>
            <TableHead className="text-micro">Value</TableHead>
            <TableHead className="text-micro"><span className="sr-only">Reveal</span></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((variable) => {
            const isRevealed = !variable.secret || revealed.has(variable.key)
            return (
              <TableRow key={variable.key}>
                <TableCell className="font-dotmatrix text-xs text-foreground">{variable.key}{variable.secret ? <span className="sr-only"> secret</span> : null}</TableCell>
                <TableCell className="max-w-48 truncate font-dotmatrix text-xs text-muted-foreground">
                  <span key={isRevealed ? "revealed" : "masked"} className="inline-block transition-opacity duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none motion-safe:s02-overlay-in">{isRevealed ? variable.value : maskValue(variable.value)}</span>
                </TableCell>
                <TableCell className="w-10">
                  {variable.secret ? (
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
                      onClick={() => toggle(variable.key)}
                      aria-label={revealed.has(variable.key) ? `Hide ${variable.key}` : `Reveal ${variable.key}`}
                      aria-pressed={revealed.has(variable.key)}
                    >
                      {revealed.has(variable.key) ? (
                        <EyeSlash size={14} weight="light" />
                      ) : (
                        <Eye size={14} weight="light" />
                      )}
                    </Button>
                  ) : null}
                </TableCell>
              </TableRow>
            )
          })}
          {visible.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3} className="py-6 text-center">No variables match.</TableCell>
            </TableRow>
          ) : null}
        </TableBody>
      </Table>
    </div>
  )
}

export { EnvViewer }
export type { EnvVariable }
