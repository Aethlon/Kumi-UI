import * as React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const
type Method = (typeof METHODS)[number]

function ApiPlayground({
  defaultUrl = "https://api.example.com/v1/relays",
  onSend,
  className,
}: {
  defaultUrl?: string
  onSend?: (method: Method, url: string) => Promise<string> | string
  className?: string
}) {
  const [method, setMethod] = React.useState<Method>("GET")
  const [url, setUrl] = React.useState(defaultUrl)
  const [response, setResponse] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [status, setStatus] = React.useState<number | null>(null)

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

  return (
    <div data-slot="api-playground" className={cn("flex w-full max-w-xl flex-col gap-3", className)}>
      <div className="flex items-stretch gap-2">
        <div className="flex shrink-0 items-center gap-0.5 rounded-lg bg-muted/50 p-1" role="group" aria-label="HTTP method">
          {METHODS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={method === item}
              onClick={() => setMethod(item)}
              className={cn(
                "rounded-md px-2 py-1 font-dotmatrix text-[0.65rem] outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-2 focus-visible:ring-ring/60",
                method === item
                  ? "bg-card font-medium text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <Input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          aria-label="Request URL"
          className="min-w-0 flex-1 font-dotmatrix text-xs"
        />
        <Button onClick={send} disabled={loading} className="shrink-0">
          {loading ? <Spinner className="size-3.5" /> : null}
          {loading ? "Sending" : "Send"}
        </Button>
      </div>
      {response !== null ? (
        <div className="overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2 px-4 pt-3">
            <span className={cn("font-dotmatrix text-xs", status !== null && status < 400 ? "text-brand" : "text-rx-rose")}>
              {status}
            </span>
            <span className="font-dotmatrix text-xs text-muted-foreground">{method} {url}</span>
          </div>
          <pre className="max-h-56 overflow-auto px-4 py-3 font-dotmatrix text-xs leading-relaxed text-muted-foreground">
            {response}
          </pre>
        </div>
      ) : null}
    </div>
  )
}

export { ApiPlayground }
