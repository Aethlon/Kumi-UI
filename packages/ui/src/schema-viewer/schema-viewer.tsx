import * as React from "react"
import { CheckIcon as Check, CopyIcon as Copy } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { cn } from "@kumi/utils"

const schemaViewerVariants = cva(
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

export interface SchemaField {
  name: string
  type: string
  required?: boolean
  description?: string
  defaultValue?: string
  deprecated?: boolean
}

export interface SchemaViewerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">,
    VariantProps<typeof schemaViewerVariants> {
  title?: string
  description?: string
  fields: SchemaField[]
  className?: string
}

function buildSchemaJson(title: string, fields: SchemaField[]) {
  const properties: Record<string, Record<string, string>> = {}
  const required: string[] = []
  for (const field of fields) {
    const entry: Record<string, string> = { type: field.type }
    if (field.description) entry.description = field.description
    if (field.defaultValue !== undefined) entry.default = field.defaultValue
    properties[field.name] = entry
    if (field.required) required.push(field.name)
  }
  return JSON.stringify({ title, type: "object", properties, required }, null, 2)
}

function SchemaViewer({
  title = "Schema",
  description,
  fields,
  density,
  className,
  ...props
}: SchemaViewerProps) {
  const [copied, setCopied] = React.useState(false)
  const requiredCount = fields.filter((field) => field.required).length
  const schemaJson = buildSchemaJson(title, fields)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copySchema() {
    try {
      await navigator.clipboard.writeText(schemaJson)
      setCopied(true)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div
      data-slot="schema-viewer"
      className={cn(schemaViewerVariants({ density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {fields.length} FIELDS · {requiredCount} REQUIRED
        </span>
        <Button
          variant="ghost"
          size="icon-xs"
          className="ml-auto min-h-11 min-w-11"
          onClick={() => void copySchema()}
          aria-label={copied ? "Copied schema JSON" : "Copy schema JSON"}
        >
          {copied ? (
            <Check size={14} weight="light" aria-hidden className="text-rx-emerald" />
          ) : (
            <Copy size={14} weight="light" aria-hidden />
          )}
        </Button>
      </div>
      {description ? (
        <p className="text-sm font-normal text-muted-foreground">{description}</p>
      ) : null}

      <div className="overflow-x-auto overscroll-contain">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="font-dotmatrix text-[0.65rem] tracking-widest uppercase">Field</TableHead>
            <TableHead className="font-dotmatrix text-[0.65rem] tracking-widest uppercase">Type</TableHead>
            <TableHead className="font-dotmatrix text-[0.65rem] tracking-widest uppercase">Required</TableHead>
            <TableHead className="font-dotmatrix text-[0.65rem] tracking-widest uppercase">Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fields.map((field) => (
            <TableRow key={field.name}>
              <TableCell className="font-dotmatrix text-xs font-normal text-foreground">
                {field.name}
              </TableCell>
              <TableCell className="font-dotmatrix text-xs text-brand">{field.type}</TableCell>
              <TableCell>
                {field.required ? (
                  <Badge variant="secondary" className="font-dotmatrix">
                    required
                  </Badge>
                ) : (
                  <span className="font-dotmatrix text-xs text-muted-foreground">optional</span>
                )}
              </TableCell>
              <TableCell className="max-w-56">
                <span className="block truncate text-sm font-normal text-muted-foreground" title={field.description}>
                  {field.description ?? "—"}
                </span>
                {field.defaultValue !== undefined ? (
                  <span className="block truncate font-dotmatrix text-xs text-muted-foreground">
                    default: {field.defaultValue}
                  </span>
                ) : null}
                {field.deprecated ? (
                  <Badge variant="outline" className="mt-1 font-dotmatrix text-rx-amber">
                    deprecated
                  </Badge>
                ) : null}
              </TableCell>
            </TableRow>
          ))}
          {fields.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="py-6 text-center">
                <span className="text-sm font-normal text-muted-foreground">No fields defined.</span>
              </TableCell>
            </TableRow>
          ) : null}
        </TableBody>
      </Table>
      </div>

    </div>
  )
}

export { SchemaViewer, schemaViewerVariants }
