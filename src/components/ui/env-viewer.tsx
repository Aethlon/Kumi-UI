import * as React from "react"
import { Eye, EyeSlash } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/ui/search-input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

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
      className={cn("flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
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
                <TableCell className="font-dotmatrix text-xs text-foreground">{variable.key}</TableCell>
                <TableCell className="max-w-48 truncate font-dotmatrix text-xs text-muted-foreground">
                  {isRevealed ? variable.value : maskValue(variable.value)}
                </TableCell>
                <TableCell className="w-10">
                  {variable.secret ? (
                    <Button
                      variant="ghost"
                      size="icon-xs"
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
