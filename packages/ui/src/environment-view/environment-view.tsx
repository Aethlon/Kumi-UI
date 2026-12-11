import * as React from "react"
import {
  CheckIcon as Check,
  CopyIcon as Copy,
  EyeIcon as Eye,
  EyeSlashIcon as EyeSlash,
  KeyIcon as Key,
  TerminalWindowIcon as TerminalWindow,
} from "@kumi/icons"

import { AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import type { EnvironmentViewProps } from "./environment-view.types"
import { environmentViewVariants, type EnvironmentViewVariantProps } from "./environment-view.variants"

const MASK = "••••••••"

function EnvironmentView({
  variables,
  title = "Environment",
  subtitle,
  emptyLabel = "No environment variables set.",
  onCopy,
  className,
  variant,
  size,
  ...props
}: EnvironmentViewProps & EnvironmentViewVariantProps) {
  const [revealed, setRevealed] = React.useState<ReadonlySet<string>>(new Set())
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null)
  const secrets = variables.filter((variable) => variable.secret).length

  const toggleReveal = (key: string) => {
    setRevealed((current) => {
      const next = new Set(current)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const copyValue = (key: string, value: string) => {
    onCopy?.(key, value)
    try {
      const clipboard = navigator.clipboard
      if (clipboard?.writeText) void clipboard.writeText(value).catch(() => undefined)
    } catch {
      // Clipboard is best-effort; the copied affordance below still confirms intent.
    }
    setCopiedKey(key)
  }

  return (
    <section
      data-slot="environment-view"
      aria-label={title}
      className={cn(environmentViewVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<TerminalWindow size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle ?? (variables.length > 0 ? `${variables.length} variables · ${secrets} secret` : undefined)}
      />

      {variables.length === 0 ? (
        <p className="s02-reveal rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ul className="s02-list-in flex flex-col divide-y divide-border/25 motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100">
          {variables.map((variable) => {
            const isRevealed = !variable.secret || revealed.has(variable.key)
            const copied = copiedKey === variable.key
            return (
              <li
                key={variable.key}
                data-secret={variable.secret ? "true" : undefined}
                className="flex min-h-11 items-center gap-2 rounded-md py-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/25"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-1.5">
                    <span className="truncate font-dotmatrix text-xs text-foreground">{variable.key}</span>
                    {variable.secret ? (
                      <Badge variant="outline" className="font-dotmatrix text-[0.6rem] text-rx-amber ring-1 ring-rx-amber/25">
                        <Key size={10} weight="light" aria-hidden />
                        secret
                      </Badge>
                    ) : null}
                  </span>
                  <span
                    key={isRevealed ? "revealed" : "masked"}
                    data-state={isRevealed ? "revealed" : "masked"}
                    className="s02-reveal block truncate font-dotmatrix text-[0.7rem] text-muted-foreground motion-reduce:animate-none"
                    aria-label={variable.secret && !isRevealed ? `${variable.key} value masked` : undefined}
                  >
                    = {isRevealed ? variable.value : MASK}
                  </span>
                  {variable.description ? (
                    <span className="block truncate text-xs font-normal text-muted-foreground">{variable.description}</span>
                  ) : null}
                </span>
                {variable.secret ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={isRevealed ? `Hide ${variable.key}` : `Reveal ${variable.key}`}
                    aria-pressed={isRevealed}
                    onClick={() => toggleReveal(variable.key)}
                    className="min-h-11 min-w-11 shrink-0 text-muted-foreground hover:text-foreground sm:min-h-7 sm:min-w-7"
                  >
                    <span key={isRevealed ? "hide" : "reveal"} className="s02-check-pop inline-flex motion-reduce:animate-none">
                      {isRevealed ? <EyeSlash weight="light" aria-hidden /> : <Eye weight="light" aria-hidden />}
                    </span>
                  </Button>
                ) : null}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={copied ? `${variable.key} copied` : `Copy ${variable.key}`}
                  onClick={() => copyValue(variable.key, variable.value)}
                  className={cn(
                    "min-h-11 min-w-11 shrink-0 text-muted-foreground hover:text-foreground sm:min-h-7 sm:min-w-7",
                    copied && "text-rx-emerald",
                  )}
                >
                  <span key={copied ? "copied" : "copy"} className="s02-check-pop inline-flex motion-reduce:animate-none">
                    {copied ? <Check weight="light" aria-hidden /> : <Copy weight="light" aria-hidden />}
                  </span>
                </Button>
              </li>
            )
          })}
        </ul>
      )}
      <p aria-live="polite" className="sr-only">
        {copiedKey ? `${copiedKey} copied to clipboard` : ""}
      </p>
    </section>
  )
}

export { EnvironmentView }
