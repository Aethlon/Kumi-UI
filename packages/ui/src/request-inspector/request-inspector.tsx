import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { cn } from "@kumi/utils"

function statusChipClass(status: number) {
  if (status >= 200 && status < 300) return "bg-brand/10 text-brand"
  if (status >= 400 && status < 500) return "bg-rx-amber/10 text-rx-amber"
  if (status >= 500) return "bg-rx-rose/10 text-rx-rose"
  return "bg-muted text-muted-foreground"
}

function formatDuration(durationMs: number) {
  return durationMs >= 1000
    ? `${(durationMs / 1000).toFixed(2)} S`
    : `${Math.round(durationMs)} MS`
}

function HeadersTable({
  headers,
  emptyText,
}: {
  headers?: Record<string, string>
  emptyText: string
}) {
  const entries = headers ? Object.entries(headers) : []
  if (entries.length === 0) {
    return <p className="text-sm font-normal text-muted-foreground">{emptyText}</p>
  }
  return (
    <div className="overflow-x-auto overscroll-contain">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="h-auto px-2 py-1.5">Name</TableHead>
          <TableHead className="h-auto px-2 py-1.5">Value</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {entries.map(([name, value]) => (
          <TableRow key={name}>
            <TableCell className="px-2 py-1.5 font-dotmatrix text-xs whitespace-normal break-all text-foreground">
              {name}
            </TableCell>
            <TableCell className="px-2 py-1.5 font-dotmatrix text-xs whitespace-normal break-all text-muted-foreground">
              {value}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
    </div>
  )
}

function BodyBlock({ body, emptyText }: { body?: string; emptyText: string }) {
  if (!body) {
    return <p className="text-sm font-normal text-muted-foreground">{emptyText}</p>
  }
  return (
    <pre className="max-h-56 overflow-auto overscroll-contain rounded-lg bg-muted/50 px-3 py-2.5 font-dotmatrix text-xs leading-relaxed text-foreground/90">
      {body}
    </pre>
  )
}

function RequestInspector({
  method,
  url,
  status,
  durationMs,
  requestHeaders,
  requestBody,
  responseBody,
  responseHeaders,
  className,
}: {
  method: string
  url: string
  status?: number
  durationMs?: number
  requestHeaders?: Record<string, string>
  requestBody?: string
  responseBody?: string
  responseHeaders?: Record<string, string>
  className?: string
}) {
  return (
    <div
      data-slot="request-inspector"
      className={cn(
        "flex w-full max-w-xl flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="shrink-0 rounded-md bg-muted px-2 py-1 font-dotmatrix text-xs font-medium text-foreground">
          {method}
        </span>
        <span
          title={url}
          className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground"
        >
          {url}
        </span>
        {status !== undefined ? (
          <span
            className={cn(
              "shrink-0 rounded-md px-1.5 py-0.5 font-dotmatrix text-xs",
              statusChipClass(status),
            )}
          >
            {status}
          </span>
        ) : null}
        {durationMs !== undefined ? (
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
            {formatDuration(durationMs)}
          </span>
        ) : null}
      </div>
      <Tabs defaultValue="request">
        <TabsList variant="line">
          <TabsTrigger value="request" className="min-h-11">Request</TabsTrigger>
          <TabsTrigger value="response" className="min-h-11">Response</TabsTrigger>
        </TabsList>
        <TabsContent value="request" className="mt-4">
          <div className="flex flex-col gap-4">
            <section className="flex flex-col gap-2">
              <p className="text-micro">Request headers</p>
              <HeadersTable headers={requestHeaders} emptyText="No request headers." />
            </section>
            <section className="flex flex-col gap-2">
              <p className="text-micro">Request body</p>
              <BodyBlock body={requestBody} emptyText="No request body." />
            </section>
          </div>
        </TabsContent>
        <TabsContent value="response" className="mt-4">
          <div className="flex flex-col gap-4">
            <section className="flex flex-col gap-2">
              <p className="text-micro">Response body</p>
              <BodyBlock body={responseBody} emptyText="No response body." />
            </section>
            <section className="flex flex-col gap-2">
              <p className="text-micro">Response headers</p>
              <HeadersTable headers={responseHeaders} emptyText="No response headers." />
            </section>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export { RequestInspector }
