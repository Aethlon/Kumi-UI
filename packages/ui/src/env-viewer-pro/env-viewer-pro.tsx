import * as React from "react"
import {
  CheckIcon as Check,
  CopyIcon as Copy,
  EyeIcon as Eye,
  EyeSlashIcon as EyeSlash,
} from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { SearchInput } from "../search-input/search-input"
import { SegmentedControl } from "../segmented-control/segmented-control"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { cn } from "@kumi/utils"

const envViewerProVariants = cva(
  "flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      density: {
        comfortable: "p-4",
        compact: "p-3",
      },
    },
    defaultVariants: { density: "comfortable" },
  },
)

export interface EnvVariablePro {
  key: string
  value: string
  secret?: boolean
  group?: string
  description?: string
}

export interface EnvViewerProProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">,
    VariantProps<typeof envViewerProVariants> {
  variables: EnvVariablePro[]
  title?: string
  className?: string
}

const MASK = "••••••••••"

function matchesQuery(variable: EnvVariablePro, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    variable.key.toLowerCase().includes(q) ||
    (variable.description ?? "").toLowerCase().includes(q) ||
    (variable.group ?? "").toLowerCase().includes(q)
  )
}

function EnvViewerPro({
  variables,
  title = "Environment",
  density,
  className,
  ...props
}: EnvViewerProProps) {
  const [query, setQuery] = React.useState("")
  const [group, setGroup] = React.useState("all")
  const [revealed, setRevealed] = React.useState<Set<string>>(new Set())
  const [revealAll, setRevealAll] = React.useState(false)
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null)

  const groups = React.useMemo(() => {
    const seen: string[] = []
    for (const variable of variables) {
      if (variable.group && !seen.includes(variable.group)) seen.push(variable.group)
    }
    return seen
  }, [variables])

  const visible = variables.filter(
    (variable) =>
      (group === "all" || (variable.group ?? "") === group) && matchesQuery(variable, query),
  )
  const secretCount = variables.filter((variable) => variable.secret).length

  React.useEffect(() => {
    if (!copiedKey) return
    const timer = window.setTimeout(() => setCopiedKey(null), 1600)
    return () => window.clearTimeout(timer)
  }, [copiedKey])

  function toggle(key: string) {
    setRevealed((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  async function copyVariable(variable: EnvVariablePro) {
    try {
      await navigator.clipboard.writeText(`${variable.key}=${variable.value}`)
      setCopiedKey(variable.key)
    } catch {
      /* clipboard unavailable */
    }
  }

  function toggleRevealAll() {
    setRevealAll((value) => !value)
    if (revealAll) setRevealed(new Set())
  }

  return (
    <div
      data-slot="env-viewer-pro"
      className={cn(envViewerProVariants({ density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {visible.length} VARS · {secretCount} SECRETS
        </span>
        <div className="ml-auto flex items-center gap-1.5">
          <SearchInput
            value={query}
            onValueChange={setQuery}
            placeholder="Filter keys"
            aria-label="Filter variables"
            className="max-w-40"
          />
          <Button
            variant="ghost"
            size="sm"
            className="min-h-11 sm:min-h-9"
            aria-pressed={revealAll}
            onClick={toggleRevealAll}
            disabled={secretCount === 0}
          >
            {revealAll ? <EyeSlash size={14} weight="light" aria-hidden /> : <Eye size={14} weight="light" aria-hidden />}
            {revealAll ? "Hide all" : "Reveal all"}
          </Button>
        </div>
      </div>

      {groups.length > 1 ? (
        <SegmentedControl
          size="sm"
          aria-label="Filter by group"
          value={group}
          onValueChange={setGroup}
          options={[
            { value: "all", label: "All" },
            ...groups.map((name) => ({ value: name, label: name })),
          ]}
        />
      ) : null}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="font-dotmatrix text-[0.65rem] tracking-widest uppercase">Key</TableHead>
            <TableHead className="font-dotmatrix text-[0.65rem] tracking-widest uppercase">Value</TableHead>
            <TableHead className="font-dotmatrix text-[0.65rem] tracking-widest uppercase">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((variable) => {
            const isRevealed = !variable.secret || revealAll || revealed.has(variable.key)
            const copied = copiedKey === variable.key
            return (
              <TableRow key={variable.key}>
                <TableCell className="max-w-44">
                  <span className="block truncate font-dotmatrix text-xs text-foreground" title={variable.key}>
                    {variable.key}
                  </span>
                  {variable.description ? (
                    <span className="block truncate text-xs font-normal text-muted-foreground" title={variable.description}>
                      {variable.description}
                    </span>
                  ) : null}
                </TableCell>
                <TableCell className="max-w-44">
                  <span className="flex items-center gap-1.5">
                    <span
                      key={isRevealed ? "revealed" : "masked"}
                      className="inline-block truncate transition-opacity duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none motion-safe:s02-overlay-in font-dotmatrix text-xs text-muted-foreground"
                      title={isRevealed ? variable.value : undefined}
                    >
                      {isRevealed ? variable.value : MASK}
                    </span>
                    {variable.secret ? (
                      <Badge variant="outline" className="shrink-0 font-dotmatrix text-rx-amber">
                        secret
                      </Badge>
                    ) : null}
                    {variable.group ? (
                      <Badge variant="ghost" className="shrink-0 font-dotmatrix text-muted-foreground">
                        {variable.group}
                      </Badge>
                    ) : null}
                  </span>
                </TableCell>
                <TableCell className="w-20">
                  <span className="flex items-center gap-0.5">
                    {variable.secret ? (
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
                        onClick={() => toggle(variable.key)}
                        aria-label={revealed.has(variable.key) || revealAll ? `Hide ${variable.key}` : `Reveal ${variable.key}`}
                        aria-pressed={revealed.has(variable.key) || revealAll}
                      >
                        {revealed.has(variable.key) || revealAll ? (
                          <EyeSlash size={14} weight="light" aria-hidden />
                        ) : (
                          <Eye size={14} weight="light" aria-hidden />
                        )}
                      </Button>
                    ) : null}
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
                      onClick={() => void copyVariable(variable)}
                      aria-label={copied ? `Copied ${variable.key}` : `Copy ${variable.key}`}
                    >
                      {copied ? (
                        <Check size={14} weight="light" aria-hidden className="text-brand" />
                      ) : (
                        <Copy size={14} weight="light" aria-hidden />
                      )}
                    </Button>
                  </span>
                </TableCell>
              </TableRow>
            )
          })}
          {visible.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3} className="py-6 text-center">
                <span className="text-sm font-normal text-muted-foreground">No variables match.</span>
              </TableCell>
            </TableRow>
          ) : null}
        </TableBody>
      </Table>
    </div>
  )
}

export { EnvViewerPro, envViewerProVariants }
