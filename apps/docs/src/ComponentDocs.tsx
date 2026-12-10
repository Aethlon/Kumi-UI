import { useEffect, useState } from "react"
import { ArrowRight } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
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
import { getComponentDoc, type ComponentDoc } from "./componentDocsData.ts"
import { DEMO_BY_SLUG, loadDemoCode, type DemoEntry } from "./demos"
import { MDX_SLUGS, MdxDoc } from "./pages/MdxDoc"
import { navigate } from "./route"

/* Usage source loads on demand via demos.ts (per-slug promise cache) and
   shows the first 40 lines, so the main bundle carries no example text. */
function UsageCode({ slug }: { slug: string }) {
  const [code, setCode] = useState<string | null>(null)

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

  if (code === null) {
    return (
      <div className="flex flex-col gap-3">
        <div aria-hidden className="h-32 animate-pulse rounded-2xl bg-muted motion-reduce:animate-none" />
        <span className="sr-only">Loading example code…</span>
      </div>
    )
  }
  return <CodeBlock code={code} label="example.tsx" />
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
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-12 first:mt-0" aria-label={title}>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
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

  return (
    <div className="flex flex-col rounded-2xl bg-card p-5">
      <p className="text-base font-normal text-foreground">{title}</p>
      {description ? (
        <p className="mt-1.5 line-clamp-2 text-sm font-normal text-muted-foreground">
          {description}
        </p>
      ) : null}
      <div className="mt-auto pt-4">
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          onClick={() => onOpen(slug)}
        >
          Open
          <ArrowRight size={14} weight="light" aria-hidden />
        </Button>
      </div>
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
    <div className="mt-14">
      <Section title="When to use">
        <BulletList items={resolved.whenToUse} tone="brand" />
      </Section>

      <Section title="When not to use">
        <BulletList items={resolved.whenNotToUse} tone="rose" />
      </Section>

      <Section title="Installation">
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
                and its registry dependencies (see the Meta card) into your project,
                then import it from there.
              </p>
              <p className="mt-3 text-sm font-normal text-muted-foreground">
                Requires React 19 — components use Base UI primitives and design tokens only.
              </p>
              <div className="mt-4">
                <CodeBlock
                  code={`src/components/ui/${slug}.tsx\n// + registry dependencies (see the Meta card)`}
                  label="manual"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Section>

      <Section title="Usage">
        <UsageCode slug={slug} />
      </Section>

      {resolved.api && resolved.api.length > 0 ? (
        <Section title="API reference">
          <div className="overflow-hidden rounded-2xl bg-card">
            <Table>
              <TableCaption>Props for {entry.title}.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Prop</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Default</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {resolved.api.map((row) => (
                  <TableRow key={row.prop}>
                    <TableCell className="font-dotmatrix text-xs text-foreground">
                      {row.prop}
                    </TableCell>
                    <TableCell className="font-dotmatrix text-xs whitespace-normal">
                      {row.type}
                    </TableCell>
                    <TableCell className="font-dotmatrix text-xs whitespace-normal">
                      {row.default ?? "—"}
                    </TableCell>
                    <TableCell className="whitespace-normal">{row.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Section>
      ) : null}

      {resolved.keyboard && resolved.keyboard.length > 0 ? (
        <Section title="Keyboard interactions">
          <div className="rounded-2xl bg-card p-5">
            <KeyboardList items={resolved.keyboard} />
          </div>
        </Section>
      ) : null}

      {resolved.a11y && resolved.a11y.length > 0 ? (
        <Section title="Accessibility">
          <div className="rounded-2xl bg-card p-5">
            <BulletList items={resolved.a11y} tone="brand" />
          </div>
        </Section>
      ) : null}

      {resolved.motion && resolved.motion.length > 0 ? (
        <Section title="Motion">
          <div className="rounded-2xl bg-card p-5">
            <BulletList items={resolved.motion} tone="brand" />
          </div>
        </Section>
      ) : null}

      {resolved.responsive && resolved.responsive.length > 0 ? (
        <Section title="Responsive behavior">
          <div className="rounded-2xl bg-card p-5">
            <BulletList items={resolved.responsive} tone="brand" />
          </div>
        </Section>
      ) : null}

      {related.length > 0 ? (
        <Section title="Related">
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((next) => (
              <RelatedCard key={next} slug={next} onOpen={goRelated} />
            ))}
          </div>
        </Section>
      ) : null}

      {hasGuide ? (
        <Section title="Guide">
          <MdxDoc slug={slug} showBackToTop={slug !== "back-to-top"} />
        </Section>
      ) : null}
    </div>
  )
}

export { ComponentDocs }
