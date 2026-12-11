import { useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"

import {
  CheckIcon,
  ArrowRightIcon as ArrowRight,
  CopyIcon as Copy,
  TextAlignLeftIcon as TextAlignLeft,
} from "@kumi/icons"
import { Button } from "@kumi/ui/button"
import { cn } from "@kumi/utils"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@kumi/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kumi/ui/tabs"

import { CATALOG } from "./catalog"
import { CodeBlock } from "./CodeBlock"
import { SyntaxCode } from "./SyntaxCode"
import { BackToTop } from "./components/BackToTop"
import { copyShortcut, useCopyFeedback } from "./components/useCopy"
import { getComponentDoc, type ComponentDoc } from "./componentDocsData.ts"
import { DEMO_BY_SLUG, loadDemoCode, type DemoEntry } from "./demos"
import { MDX_SLUGS, MdxDoc } from "./pages/MdxDoc"
import { navigate } from "./route"

function selectUsageCode(node: HTMLElement | null) {
  if (!node) return
  const pre = node.querySelector("pre")
  const selection = window.getSelection()
  if (!pre || !selection) return
  const range = document.createRange()
  range.selectNodeContents(pre)
  selection.removeAllRanges()
  selection.addRange(range)
}

/* Usage source loads on demand via demos.ts (per-slug promise cache) and
   shows the first 40 lines, so the main bundle carries no example text.
   The chrome mirrors CodeBlock (same copy contract, same fallback select)
   because the mobile-only wrap toggle must sit in this header row; the
   toggle is hidden at md and up, where the <pre> is forced back to
   whitespace-pre so desktop keeps its single-line horizontal scroll. */
function UsageCode({ slug }: { slug: string }) {
  const [code, setCode] = useState<string | null>(null)
  /* Wrapped ON by default for small screens (the only place the toggle
     renders); md:whitespace-pre below keeps desktop unwrapped. */
  const [wrapped, setWrapped] = useState(true)
  const surfaceRef = useRef<HTMLDivElement | null>(null)
  const { state, copy } = useCopyFeedback()

  useEffect(() => {
    let live = true
    loadDemoCode(slug).then((source) => {
      const trimmed = source.trim()
      const text = trimmed
        ? trimmed.split("\n").slice(0, 40).join("\n")
        : `// ${slug} demo source is not available yet.`
      if (live) setCode(text)
    })
    return () => {
      live = false
    }
  }, [slug])

  async function handleCopy() {
    if (!code) return
    const ok = await copy(code)
    if (!ok) selectUsageCode(surfaceRef.current)
  }

  if (code === null) {
    return (
      <div className="flex flex-col gap-3">
        <div aria-hidden className="h-32 animate-pulse rounded-2xl bg-muted motion-reduce:animate-none" />
        <span className="sr-only">Loading example code…</span>
      </div>
    )
  }

  const actionLabel =
    state === "copied"
      ? "Copied"
      : state === "failed"
        ? `Press ${copyShortcut()}`
        : "Copy"

  return (
    <div
      ref={surfaceRef}
      className="group/code relative min-w-0 max-w-full overflow-hidden rounded-2xl border-t border-border/40 bg-card"
    >
      <div className="flex min-w-0 items-center justify-between gap-3 px-5 pt-3 pb-2">
        <span className="text-micro min-w-0 flex-1 truncate">example.tsx</span>
        <div className="flex shrink-0 items-center gap-1">
          <Button
            variant="ghost"
            size="xs"
            aria-pressed={wrapped}
            onClick={() => setWrapped((value) => !value)}
            className={cn(
              "min-h-11 min-w-11 shrink-0 text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none md:hidden",
              wrapped && "text-foreground",
            )}
          >
            <TextAlignLeft aria-hidden size={14} weight="light" />
            <span className="sr-only">Toggle line wrap</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            aria-label={state === "copied" ? "Copied to clipboard" : "Copy code"}
            className={cn(
              "h-11 shrink-0 gap-1.5 px-2 text-xs text-muted-foreground sm:h-8",
              state === "copied" && "text-foreground",
            )}
          >
            {state === "copied" ? (
              <CheckIcon aria-hidden className="size-3.5" />
            ) : (
              <Copy aria-hidden size={14} weight="light" />
            )}
            <span
              aria-live="polite"
              className={cn(
                "min-w-11 text-right tabular-nums",
                state === "failed" && "text-foreground",
              )}
            >
              {actionLabel}
            </span>
          </Button>
        </div>
      </div>
      <SyntaxCode
        code={code}
        language="tsx"
        className={cn(
          "max-h-96 min-w-0 max-w-full overflow-auto px-5 pt-2 pb-5",
          wrapped && "whitespace-pre-wrap break-words md:whitespace-pre",
        )}
      />
    </div>
  )
}

type PackageManager = "pnpm" | "npm" | "yarn" | "bun"

const PACKAGE_MANAGERS: { value: PackageManager; label: string }[] = [
  { value: "pnpm", label: "pnpm" },
  { value: "npm", label: "npm" },
  { value: "yarn", label: "yarn" },
  { value: "bun", label: "bun" },
]

function cliCommand(manager: PackageManager, slug: string) {
  switch (manager) {
    case "pnpm":
      return `pnpm dlx shadcn@latest add @kumi/${slug}`
    case "npm":
      return `npx shadcn@latest add @kumi/${slug}`
    case "yarn":
      return `yarn dlx shadcn@latest add @kumi/${slug}`
    case "bun":
      return `bunx --bun shadcn@latest add @kumi/${slug}`
  }
}

function Section({
  title,
  id,
  className,
  children,
}: {
  title: string
  id: string
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={cn("mt-12 scroll-mt-24 first:mt-0", className)}
      aria-label={title}
    >
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

export interface DocSectionLink {
  id: string
  title: string
}

/* Single source of truth for the docs section anchors: ComponentDocs stamps
   these ids on its Sections, and ComponentView's wide-screen right rail
   ("On this page") links to exactly the sections that render for a slug. */
export function componentDocSections(
  doc: ComponentDoc,
  relatedCount: number,
  hasGuide: boolean,
): DocSectionLink[] {
  return [
    { id: "when-to-use", title: "When to use" },
    { id: "when-not-to-use", title: "When not to use" },
    { id: "installation", title: "Installation" },
    { id: "usage", title: "Usage" },
    ...(doc.api && doc.api.length > 0
      ? [{ id: "api-reference", title: "API reference" }]
      : []),
    ...(doc.keyboard && doc.keyboard.length > 0
      ? [{ id: "keyboard-interactions", title: "Keyboard interactions" }]
      : []),
    ...(doc.a11y && doc.a11y.length > 0
      ? [{ id: "accessibility", title: "Accessibility" }]
      : []),
    ...(doc.motion && doc.motion.length > 0
      ? [{ id: "motion", title: "Motion" }]
      : []),
    ...(doc.responsive && doc.responsive.length > 0
      ? [{ id: "responsive-behavior", title: "Responsive behavior" }]
      : []),
    ...(relatedCount > 0 ? [{ id: "related", title: "Related" }] : []),
    ...(hasGuide ? [{ id: "guide", title: "Guide" }] : []),
  ]
}

function BulletList({ items, tone }: { items: string[]; tone: "brand" | "rose" }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-2 text-sm font-normal text-muted-foreground"
        >
          <span
            aria-hidden
            className={
              tone === "brand"
                ? "mt-[7px] size-1.5 shrink-0 rounded-full bg-brand"
                : "mt-[7px] size-1.5 shrink-0 rounded-full bg-rx-rose"
            }
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function KeyboardList({ items }: { items: NonNullable<ComponentDoc["keyboard"]> }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li
          key={`${item.keys}-${item.action}`}
          className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-normal text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1">
            {item.keys.split(" / ").map((part, index) => (
              <span key={`${part}-${index}`} className="inline-flex items-center gap-1">
                {index > 0 ? <span aria-hidden>/</span> : null}
                <kbd className="rounded-md bg-muted px-1.5 py-0.5 font-dotmatrix text-xs whitespace-nowrap text-foreground">
                  {part.trim()}
                </kbd>
              </span>
            ))}
          </span>
          <span>{item.action}</span>
        </li>
      ))}
    </ul>
  )
}

function RelatedCard({
  slug,
  onOpen,
}: {
  slug: string
  onOpen: (slug: string) => void
}) {
  const demo = DEMO_BY_SLUG.get(slug)
  const meta = CATALOG[slug]
  const title = demo?.title ?? meta?.title ?? slug
  const description = demo?.description ?? meta?.description ?? ""

  /* The whole card is a real anchor: href carries the destination for
     open-in-new-tab / copy-link, and the click is intercepted into the
     router callback so in-app navigation stays client-side. */
  return (
    <a
      href={`/components/${slug}`}
      onClick={(event) => {
        event.preventDefault()
        onOpen(slug)
      }}
      className="group flex min-h-11 flex-col rounded-2xl bg-card p-5 outline-none transition-[background-color,color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted motion-reduce:transition-none"
    >
      <p className="text-base font-normal text-foreground">{title}</p>
      {description ? (
        <p className="mt-1.5 line-clamp-2 text-sm font-normal text-muted-foreground">
          {description}
        </p>
      ) : null}
      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-normal text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:text-foreground">
        Open
        <ArrowRight
          size={14}
          weight="light"
          aria-hidden
          className="transition-transform duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      </span>
    </a>
  )
}

/* -------------------------------------------------------------------------
   Guide pipe tables. The MDX guides in packages/ui/src/<slug>/docs/*.mdx
   write API tables in Markdown pipe syntax, but the docs Vite config
   compiles MDX without remark-gfm, so those tables arrive as one paragraph
   of raw "| Prop | Type | …" text instead of a <table>. The proper fix is
   remark-gfm in apps/docs/vite.config.ts (outside this file's owned set);
   until that lands, this wrapper converts such paragraphs — read-only —
   into semantic tables rendered by portal into a placeholder inserted
   after the (hidden, never removed) source paragraph, so React's own DOM
   ownership is never disturbed. Once GFM compiles real tables, no
   paragraph matches the pipe pattern and this wrapper is inert.
   ------------------------------------------------------------------------- */

/* Cells keep their inline segments: splitting happens only inside text
   nodes, so <code> spans (whose contents may contain literal or escaped
   pipes, e.g. `1 \| 2 \| 3`) and links survive conversion intact. */
type PipeSeg =
  | { kind: "text"; text: string }
  | { kind: "code"; text: string }
  | { kind: "link"; text: string; href: string }

type PipeCell = PipeSeg[]

interface PipeTableData {
  key: string
  placeholder: HTMLElement
  header: PipeCell[]
  rows: PipeCell[][]
}

function collectPipeSegs(node: Node, out: PipeSeg[]) {
  if (node.nodeType === Node.TEXT_NODE) {
    out.push({ kind: "text", text: node.textContent ?? "" })
    return
  }
  if (!(node instanceof HTMLElement)) return
  if (node.tagName === "BR") {
    out.push({ kind: "text", text: "\n" })
    return
  }
  if (node.tagName === "CODE") {
    out.push({
      kind: "code",
      text: (node.textContent ?? "").replace(/\\\|/g, "|"),
    })
    return
  }
  if (node.tagName === "A") {
    out.push({
      kind: "link",
      text: node.textContent ?? "",
      href: node.getAttribute("href") ?? "",
    })
    return
  }
  node.childNodes.forEach((child) => collectPipeSegs(child, out))
}

function pipeCellText(cell: PipeCell): string {
  return cell.map((seg) => seg.text).join("")
}

function trimPipeCell(cell: PipeCell): PipeCell {
  const segs = cell.slice()
  while (segs.length > 0 && segs[0].kind === "text") {
    const first = segs[0]
    if (first.kind !== "text") break
    const trimmed = first.text.replace(/^\s+/, "")
    if (trimmed) {
      segs[0] = { ...first, text: trimmed }
      break
    }
    segs.shift()
  }
  while (segs.length > 0) {
    const last = segs[segs.length - 1]
    if (!last || last.kind !== "text") break
    const trimmed = last.text.replace(/\s+$/, "")
    if (trimmed) {
      segs[segs.length - 1] = { ...last, text: trimmed }
      break
    }
    segs.pop()
  }
  return segs
}

function parsePipeParagraph(
  paragraph: HTMLElement,
): { header: PipeCell[]; rows: PipeCell[][] } | null {
  /* Gate on plain text first: every non-empty line must be a pipe line.
     This is what keeps ordinary prose (including "|" union text that
     does not span whole lines) out of the conversion. */
  const textLines = (paragraph.textContent ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
  if (textLines.length < 3 || !textLines.every((line) => line.startsWith("|"))) {
    return null
  }

  const segs: PipeSeg[] = []
  paragraph.childNodes.forEach((child) => collectPipeSegs(child, segs))

  const lines: PipeCell[][] = []
  let line: PipeCell[] = [[]]
  const pushText = (text: string) => {
    /* Escaped pipes \| are cell content, not delimiters: park them behind
       a placeholder char while splitting, then restore. */
    const parked = text.replace(/\\\|/g, "\u0000")
    parked.split("\n").forEach((chunk, chunkIndex) => {
      if (chunkIndex > 0) {
        lines.push(line)
        line = [[]]
      }
      chunk.split("|").forEach((part, partIndex) => {
        if (partIndex > 0) line.push([])
        const clean = part.replace(/\u0000/g, "|")
        if (clean) line[line.length - 1].push({ kind: "text", text: clean })
      })
    })
  }
  for (const seg of segs) {
    if (seg.kind === "text") pushText(seg.text)
    else line[line.length - 1].push(seg)
  }
  lines.push(line)

  /* Drop the empty delimiter cells at each line's edges, trim, and drop
     lines that are entirely empty (e.g. after a trailing newline). */
  const normLines = lines
    .map((cells) => {
      const trimmed = cells.map(trimPipeCell)
      if (trimmed.length > 0 && pipeCellText(trimmed[0]).trim() === "") {
        trimmed.shift()
      }
      if (
        trimmed.length > 0 &&
        pipeCellText(trimmed[trimmed.length - 1]).trim() === ""
      ) {
        trimmed.pop()
      }
      return trimmed
    })
    .filter((cells) => cells.some((cell) => pipeCellText(cell).trim() !== ""))

  if (normLines.length < 3) return null
  const separatorIndex = normLines.findIndex(
    (cells) =>
      cells.length > 0 &&
      cells.every((cell) => /^:?-+:?$/.test(pipeCellText(cell).trim())),
  )
  if (separatorIndex < 1) return null
  const header = normLines[0]
  if (!header || header.length < 2) return null
  const rows = normLines
    .slice(separatorIndex + 1)
    .map((cells) =>
      Array.from({ length: header.length }, (_, index) => cells[index] ?? []),
    )
    .filter((row) => row.some((cell) => pipeCellText(cell).trim() !== ""))
  if (rows.length === 0) return null
  return { header, rows }
}

const PIPE_CODE_HEADERS = new Set(["prop", "type", "default"])
const PIPE_CODE_CLASS =
  "rounded-md bg-muted px-1.5 py-0.5 font-dotmatrix text-xs break-words text-foreground"

function PipeSegs({ cell }: { cell: PipeCell }) {
  return (
    <>
      {cell.map((seg, index) => {
        if (seg.kind === "code") {
          return (
            <code key={index} className={PIPE_CODE_CLASS}>
              {seg.text}
            </code>
          )
        }
        if (seg.kind === "link" && seg.href) {
          return (
            <a
              key={index}
              href={seg.href}
              className="text-brand underline underline-offset-4 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {seg.text}
            </a>
          )
        }
        return <span key={index}>{seg.text}</span>
      })}
    </>
  )
}

function PipeTable({ header, rows }: { header: PipeCell[]; rows: PipeCell[][] }) {
  return (
    <div className="mt-4 overflow-hidden rounded-2xl bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            {header.map((cell, index) => (
              <TableHead key={index} className="whitespace-normal break-words">
                <PipeSegs cell={cell} />
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {row.map((cell, cellIndex) => {
                const headerText = pipeCellText(header[cellIndex] ?? [])
                  .trim()
                  .toLowerCase()
                /* Prop/Type/Default columns read as code even when the
                   source cell was plain text; genuine <code> segments
                   keep their own pill instead of nesting. */
                const wrapAsCode =
                  PIPE_CODE_HEADERS.has(headerText) &&
                  !cell.some((seg) => seg.kind === "code")
                return (
                  <TableCell key={cellIndex} className="whitespace-normal break-words">
                    {wrapAsCode ? (
                      <code className={PIPE_CODE_CLASS}>
                        <PipeSegs cell={cell} />
                      </code>
                    ) : (
                      <PipeSegs cell={cell} />
                    )}
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export function PipeTableFix({
  resetKey,
  children,
}: {
  resetKey: string
  children: ReactNode
}) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [tables, setTables] = useState<PipeTableData[]>([])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const seen = new WeakSet<HTMLElement>()
    const created: { paragraph: HTMLElement; placeholder: HTMLElement }[] = []
    let counter = 0
    let disposed = false

    const scan = () => {
      if (disposed) return
      const found: PipeTableData[] = []
      root.querySelectorAll<HTMLElement>("p").forEach((paragraph) => {
        /* Any all-pipe paragraph in the docs container converts, whatever
           wrapper MDX put it in; the all-lines-pipe gate in
           parsePipeParagraph is what keeps prose out. */
        if (seen.has(paragraph)) return
        seen.add(paragraph)
        const parsed = parsePipeParagraph(paragraph)
        if (!parsed || !paragraph.parentNode) return
        const placeholder = document.createElement("div")
        paragraph.parentNode.insertBefore(placeholder, paragraph.nextSibling)
        paragraph.style.display = "none"
        created.push({ paragraph, placeholder })
        found.push({ key: `pipe-table-${counter++}`, placeholder, ...parsed })
      })
      if (found.length > 0) setTables((prev) => [...prev, ...found])
    }

    scan()
    const observer = new MutationObserver(scan)
    observer.observe(root, { childList: true, subtree: true })
    return () => {
      disposed = true
      observer.disconnect()
      for (const { paragraph, placeholder } of created) {
        paragraph.style.display = ""
        placeholder.remove()
      }
      setTables([])
    }
  }, [resetKey])

  return (
    <div ref={rootRef}>
      {children}
      {tables.map((table) =>
        createPortal(
          <PipeTable header={table.header} rows={table.rows} />,
          table.placeholder,
          table.key,
        ),
      )}
    </div>
  )
}

interface ComponentDocsProps {
  slug: string
  entry: DemoEntry
  doc?: ComponentDoc
  onNavigate?: (slug: string) => void
}

function ComponentDocs({ slug, entry, doc, onNavigate }: ComponentDocsProps) {
  const resolved = doc ?? getComponentDoc(slug, entry.category)
  const goRelated = onNavigate ?? ((next: string) => navigate(`components/${next}`))
  const hasGuide = MDX_SLUGS.includes(slug)
  const related = (resolved.related ?? []).filter((next) => next !== slug).slice(0, 4)

  return (
    <>
    <div className="mt-14">
      <Section title="When to use" id="when-to-use">
        <BulletList items={resolved.whenToUse} tone="brand" />
      </Section>

      <Section title="When not to use" id="when-not-to-use">
        <BulletList items={resolved.whenNotToUse} tone="rose" />
      </Section>

      <Section title="Installation" id="installation">
        <Tabs defaultValue="cli" className="gap-4">
          <TabsList>
            <TabsTrigger value="cli">CLI</TabsTrigger>
            <TabsTrigger value="manual">Manual</TabsTrigger>
          </TabsList>

          <TabsContent value="cli">
            <Tabs defaultValue="pnpm" className="gap-4">
              <TabsList>
                {PACKAGE_MANAGERS.map((manager) => (
                  <TabsTrigger key={manager.value} value={manager.value}>
                    {manager.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {PACKAGE_MANAGERS.map((manager) => (
                <TabsContent key={manager.value} value={manager.value}>
                  <CodeBlock code={cliCommand(manager.value, slug)} label="terminal" />
                </TabsContent>
              ))}
            </Tabs>
          </TabsContent>

          <TabsContent value="manual">
            <div className="rounded-2xl bg-card p-5">
              <p className="text-sm font-normal text-muted-foreground">
                Copy{" "}
                <code className="rounded-md bg-muted px-1.5 py-0.5 font-dotmatrix text-xs text-foreground">
                  src/components/ui/{slug}.tsx
                </code>{" "}
                and its registry dependencies into your project,
                then import it from there.
              </p>
              <p className="mt-3 text-sm font-normal text-muted-foreground">
                Requires React 19 — components use Base UI primitives and design tokens only.
              </p>
              <div className="mt-4">
                <CodeBlock
                  code={`src/components/ui/${slug}.tsx\n// + registry dependencies`}
                  label="manual"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Section>

      <Section title="Usage" id="usage">
        <UsageCode slug={slug} />
      </Section>

      {resolved.api && resolved.api.length > 0 ? (
        <Section title="API reference" id="api-reference">
          {/* The Table primitive's container owns horizontal scrolling, so
              at 390px a wide API table scrolls inside its card instead of
              widening the page; cells wrap so short tables fit outright. */}
          <div className="overflow-hidden rounded-2xl bg-card">
            <Table>
              <TableCaption>Props for {entry.title}.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="whitespace-normal break-words">Prop</TableHead>
                  <TableHead className="whitespace-normal break-words">Type</TableHead>
                  <TableHead className="whitespace-normal break-words">Default</TableHead>
                  <TableHead className="whitespace-normal break-words">Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {resolved.api.map((row) => (
                  <TableRow key={row.prop}>
                    <TableCell className="whitespace-normal break-words">
                      <code className="rounded-md bg-muted px-1.5 py-0.5 font-dotmatrix text-xs break-words text-foreground">
                        {row.prop}
                      </code>
                    </TableCell>
                    <TableCell className="whitespace-normal break-words">
                      <code className="font-dotmatrix text-xs break-words text-foreground">
                        {row.type}
                      </code>
                    </TableCell>
                    <TableCell className="font-dotmatrix text-xs whitespace-normal break-words text-foreground">
                      {row.default ?? "—"}
                    </TableCell>
                    <TableCell className="whitespace-normal break-words">
                      {row.description}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Section>
      ) : null}

      {resolved.keyboard && resolved.keyboard.length > 0 ? (
        <Section title="Keyboard interactions" id="keyboard-interactions">
          <div className="rounded-2xl bg-card p-5">
            <KeyboardList items={resolved.keyboard} />
          </div>
        </Section>
      ) : null}

      {resolved.a11y && resolved.a11y.length > 0 ? (
        <Section title="Accessibility" id="accessibility">
          <div className="rounded-2xl bg-card p-5">
            <BulletList items={resolved.a11y} tone="brand" />
          </div>
        </Section>
      ) : null}

      {resolved.motion && resolved.motion.length > 0 ? (
        <Section title="Motion" id="motion">
          <div className="rounded-2xl bg-card p-5">
            <BulletList items={resolved.motion} tone="brand" />
          </div>
        </Section>
      ) : null}

      {resolved.responsive && resolved.responsive.length > 0 ? (
        <Section title="Responsive behavior" id="responsive-behavior">
          <div className="rounded-2xl bg-card p-5">
            <BulletList items={resolved.responsive} tone="brand" />
          </div>
        </Section>
      ) : null}

      {related.length > 0 ? (
        /* Inline cards serve the single-column layout; on xl the right
           rail carries the Related links instead (ComponentView), so the
           inline section steps aside there rather than duplicating. */
        <Section title="Related" id="related" className="xl:hidden">
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((next) => (
              <RelatedCard key={next} slug={next} onOpen={goRelated} />
            ))}
          </div>
        </Section>
      ) : null}

      {hasGuide ? (
        <Section title="Guide" id="guide">
          <PipeTableFix resetKey={slug}>
            <MdxDoc slug={slug} showBackToTop={false} />
          </PipeTableFix>
        </Section>
      ) : null}
    </div>

    {/* Back-to-top for component pages, portalled like the sticky mobile
        pagination bar in ComponentView (a transformed ancestor would break
        position:fixed). MdxDoc's own instance is suppressed above: its
        bottom-4/z-30 sits under ComponentView's fixed next/prev bar
        (min-h-14 = 3.5rem + safe-area, z-30, below lg). Here the control
        clears that bar by 1rem on small screens and returns to the
        standard 1.5rem offset at lg, where the bar no longer renders.
        At 390px: button bottom = 3.5rem bar + safe-area + 1rem gap,
        z-40 above the bar's z-30, fully tappable. Tailwind-merge in cn()
        lets these utilities override the component's bottom-4/sm:bottom-6,
        and shadow-none drops the pill's shadow on component pages. */}
    {hasGuide && slug !== "back-to-top"
      ? createPortal(
          <BackToTop className="z-40 shadow-none bottom-[calc(3.5rem_+_1rem_+_env(safe-area-inset-bottom))] sm:bottom-[calc(3.5rem_+_1rem_+_env(safe-area-inset-bottom))] lg:bottom-6" />,
          document.body,
        )
      : null}
    </>
  )
}

export { ComponentDocs }
