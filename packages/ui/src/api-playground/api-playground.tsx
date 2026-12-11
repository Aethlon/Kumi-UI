import * as React from "react"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Spinner } from "../spinner/spinner"
import { cn } from "@kumi/utils"

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const
type Method = (typeof METHODS)[number]

export type ApiPlaygroundMethod = Method

export interface ApiPlaygroundProps {
  /** Initial request URL for the uncontrolled builder. */
  defaultUrl?: string
  /** Controlled HTTP method. Pair with `onMethodChange` to drive the looped preview. */
  method?: Method
  /** Initial HTTP method for the uncontrolled builder. */
  defaultMethod?: Method
  onMethodChange?: (method: Method) => void
  /** Controlled request URL. Pair with `onUrlChange`. */
  url?: string
  onUrlChange?: (url: string) => void
  onSend?: (method: Method, url: string) => Promise<string> | string
  className?: string
}

function ApiPlayground({
  defaultUrl = "https://api.example.com/v1/relays",
  method: controlledMethod,
  defaultMethod = "GET",
  onMethodChange,
  url: controlledUrl,
  onUrlChange,
  onSend,
  className,
}: ApiPlaygroundProps) {
  const [internalMethod, setInternalMethod] = React.useState<Method>(defaultMethod)
  const [internalUrl, setInternalUrl] = React.useState(defaultUrl)
  const method = controlledMethod ?? internalMethod
  const url = controlledUrl ?? internalUrl
  const [response, setResponse] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [status, setStatus] = React.useState<number | null>(null)

  function pickMethod(next: Method) {
    if (controlledMethod === undefined) setInternalMethod(next)
    onMethodChange?.(next)
  }

  function pickUrl(next: string) {
    if (controlledUrl === undefined) setInternalUrl(next)
    onUrlChange?.(next)
  }

  async function send() {
    setLoading(true)
    setResponse(null)
    try {
      const result = onSend
        ? await onSend(method, url)
        : `{\n  "method": "${method}",\n  "url": "${url}",\n  "ok": true\n}`
      setResponse(result)
      setStatus(200)
    } catch (error) {
      setResponse(String(error))
      setStatus(500)
    } finally {
      setLoading(false)
    }
  }

  const succeeded = status !== null && status < 400
  const showResponse = response !== null

  return (
    <div data-slot="api-playground" aria-busy={loading} className={cn("flex w-full max-w-xl flex-col gap-3", className)}>
      <div className="flex flex-wrap items-stretch gap-2">
        <div className="flex shrink-0 items-center gap-0.5 rounded-lg bg-muted/50 p-1" role="group" aria-label="HTTP method">
          {METHODS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={method === item}
              onClick={() => pickMethod(item)}
              className={cn(
                "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-2 py-1 font-dotmatrix text-[0.65rem] outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                method === item
                  ? "bg-card font-medium text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <Input
          value={url}
          onChange={(event) => pickUrl(event.target.value)}
          aria-label="Request URL"
          className="min-h-11 min-w-36 flex-1 basis-36 font-dotmatrix text-xs"
        />
        <Button onClick={send} disabled={loading} className="min-h-11 shrink-0">
          {loading ? <Spinner className="size-3.5" /> : null}
          {loading ? "Sending" : "Send"}
        </Button>
      </div>
      <div
        aria-hidden={!showResponse}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          showResponse ? "opacity-100" : "opacity-0",
        )}
        style={{ gridTemplateRows: showResponse ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          {response !== null ? (
            <div
              aria-live="polite"
              className="overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]"
            >
              <div className="flex min-w-0 items-center gap-2 px-4 pt-3">
                <span
                  className={cn(
                    "shrink-0 font-dotmatrix text-xs tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    succeeded ? "text-rx-emerald" : "text-rx-rose",
                  )}
                >
                  {status}
                </span>
                <span
                  className={cn(
                    "shrink-0 font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    succeeded ? "text-rx-emerald" : "text-rx-rose",
                  )}
                >
                  {succeeded ? "OK" : "Error"}
                </span>
                <span className="min-w-0 truncate font-dotmatrix text-xs text-muted-foreground">
                  {method} {url}
                </span>
              </div>
              <pre className="max-h-56 overflow-auto overscroll-contain px-4 py-3 font-dotmatrix text-xs leading-relaxed text-muted-foreground">
                {response}
              </pre>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { ApiPlayground }
