import {
  Children,
  isValidElement,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ComponentType,
  type MouseEvent,
  type ReactNode,
} from "react"
import { createPortal } from "react-dom"
import { MDXProvider } from "@mdx-js/react"
import { Copy } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { CheckIcon, ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { CodeBlock } from "../CodeBlock"
import { BackToTop } from "../components/BackToTop"
import { prefersReducedMotion } from "../components/reducedMotion"
import { ScrollProgress } from "../components/ScrollProgress"
import { ShortcutsDialog } from "../components/ShortcutsDialog"
import { useCopyFeedback } from "../components/useCopy"

type MdxModule = {
  default: ComponentType<Record<string, unknown>>
}

/* Non-eager loaders: each guide ships as its own chunk, fetched only
   when its page (or the Guide section on a component page) opens. */
const guideLoaders = import.meta.glob(
  "../../../../packages/ui/src/*/docs/*.mdx",
) as unknown as Record<string, () => Promise<MdxModule>>

/* ".../button/docs/button.mdx" -> "button" */
const guideSlug = (path: string) => path.split("/").at(-3) ?? ""

export const MDX_SLUGS: string[] = Object.keys(guideLoaders)
  .map(guideSlug)
  .filter(Boolean)
  .sort()

export const MDX_TITLES: Record<string, string> = Object.fromEntries(
  MDX_SLUGS.map((slug) => [
    slug,
    slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
  ]),
)

type GuideComponent = ComponentType<Record<string, unknown>>

/* Lazy guide components, cached per slug so React.lazy identity stays
   stable across renders. */
const guideComponents = new Map<string, GuideComponent>()

function guideComponent(slug: string): GuideComponent | undefined {
  let cached = guideComponents.get(slug)
  if (!cached) {
    const path = Object.keys(guideLoaders).find((candidate) =>
      candidate.endsWith(`/${slug}.mdx`),
    )
    if (!path) return undefined
    const load = guideLoaders[path]
    cached = lazy(() =>
      load().then((mod) => ({ default: mod.default })),
    ) as unknown as GuideComponent
    guideComponents.set(slug, cached)
  }
  return cached
}

/* -------------------------------------------------------------------------
   Section deep links.
   The app is path-routed (/docs/button), and the section id lives in the
   query string:
       /docs/button?section=usage
   Anchor clicks replace (never push) that parameter, so no route transition
   is triggered and no history entry is spammed.
   ---------------------------------------------------------------------- */

const SECTION_PARAM = "section"

/* Resolved once per page load: the only deep link we honour on mount.
   The pathname carries the guide slug under path routing; a legacy
   fragment-routed URL still in the address bar at module evaluation is
   read as a fallback (the router rewrites it to its path form after). */
const INITIAL_PATH_SEGMENTS =
  typeof window === "undefined"
    ? []
    : window.location.pathname.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean)
const INITIAL_HASH_SEGMENTS =
  typeof window === "undefined"
    ? []
    : window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean)
const INITIAL_SEGMENTS =
  INITIAL_PATH_SEGMENTS[0] === "docs" ? INITIAL_PATH_SEGMENTS : INITIAL_HASH_SEGMENTS
const INITIAL_DOC_SLUG =
  INITIAL_SEGMENTS[0] === "docs" ? (INITIAL_SEGMENTS[1] ?? "") : ""
const INITIAL_SECTION =
  typeof window === "undefined"
    ? null
    : new URLSearchParams(window.location.search).get(SECTION_PARAM)
let initialSectionApplied = false

interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

function slugify(text: string): string {
  const slug = text
    .toLowerCase()
    .trim()
    .replace(/[`~!@#$%^&*()+=|\\{}[\]:;"'<>,.?/]+/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
  return slug || "section"
}

function flattenText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(flattenText).join("")
  if (isValidElement(node)) {
    return flattenText((node.props as { children?: ReactNode }).children)
  }
  return ""
}

function sectionHref(slug: string, id: string): string {
  if (typeof window === "undefined") return `/docs/${slug}`
  const url = new URL(window.location.href)
  url.pathname = `/docs/${slug}`
  url.searchParams.set(SECTION_PARAM, id)
  url.hash = ""
  return url.toString()
}

function scrollToHeading(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  })
}

function commitSection(id: string) {
  if (typeof window === "undefined") return
  const url = new URL(window.location.href)
  url.searchParams.set(SECTION_PARAM, id)
  window.history.replaceState(null, "", url)
}

function clearSectionParam() {
  if (typeof window === "undefined") return
  if (!new URLSearchParams(window.location.search).has(SECTION_PARAM)) return
  const url = new URL(window.location.href)
  url.searchParams.delete(SECTION_PARAM)
  window.history.replaceState(null, "", url)
}

function HeadingAnchor({
  slug,
  id,
  label,
}: {
  slug: string
  id: string
  label: string
}) {
  return (
    <a
      href={sectionHref(slug, id)}
      aria-label={`Link to section: ${label}`}
      onClick={(event) => {
        event.preventDefault()
        scrollToHeading(id)
        commitSection(id)
      }}
      className="relative ml-2 inline-flex size-6 -translate-y-0.5 items-center justify-center rounded-md align-middle font-dotmatrix text-sm text-muted-foreground no-underline opacity-40 outline-none transition-[opacity,color] duration-200 ease-[var(--ease-snappy)] after:absolute after:-inset-3 after:content-[''] hover:text-foreground hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 sm:opacity-0 sm:group-hover/heading:opacity-100"
    >
      <span aria-hidden>#</span>
    </a>
  )
}

function H1(props: ComponentPropsWithoutRef<"h1">) {
  return (
    <h1
      className="mt-2 text-4xl font-semibold tracking-tight text-foreground"
      {...props}
    />
  )
}

function P(props: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className="mt-4 text-base leading-relaxed font-normal break-words text-muted-foreground"
      {...props}
    />
  )
}

function Ul(props: ComponentPropsWithoutRef<"ul">) {
  return (
    <ul
      className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed font-normal text-muted-foreground marker:text-brand"
      {...props}
    />
  )
}

function Ol(props: ComponentPropsWithoutRef<"ol">) {
  return (
    <ol
      className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed font-normal text-muted-foreground marker:text-brand"
      {...props}
    />
  )
}

function Li(props: ComponentPropsWithoutRef<"li">) {
  return <li className="leading-relaxed font-normal" {...props} />
}

function A(props: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      className="text-brand underline underline-offset-4 transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      {...props}
    />
  )
}

function nodeToText(node: ReactNode): string | undefined {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) {
    const parts = node.map(nodeToText)
    if (parts.some((part) => part === undefined)) return undefined
    return parts.join("")
  }
  return undefined
}

function extractFenced(
  children: ReactNode,
): { code: string; language?: string } | undefined {
  const list = Children.toArray(children)
  if (list.length !== 1) return undefined
  const child = list[0]
  if (!isValidElement(child)) return undefined
  const childProps = child.props as {
    children?: ReactNode
    className?: string
  }
  const code = nodeToText(childProps.children)
  if (code === undefined) return undefined
  const match = childProps.className?.match(/language-([-\w]+)/)
  return { code, language: match?.[1] }
}

function Pre({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  const fenced = extractFenced(children)
  if (fenced) {
    return (
      <div className="mt-6 min-w-0 max-w-full">
        <CodeBlock
          code={fenced.code}
          language={fenced.language ?? "plaintext"}
        />
      </div>
    )
  }
  return (
    <pre
      className="mt-6 max-w-full overflow-x-auto rounded-2xl border-t border-border/40 bg-card px-5 py-4 font-dotmatrix text-xs leading-6 text-muted-foreground"
      {...props}
    >
      {children}
    </pre>
  )
}

function Code({ className, ...props }: ComponentPropsWithoutRef<"code">) {
  const isFenced = className?.startsWith("language-")
  if (isFenced) {
    return <code className="font-dotmatrix text-xs" {...props} />
  }
  return (
    <code
      className="rounded-lg bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.8em] text-foreground"
      {...props}
    />
  )
}

function createComponents(slug: string) {
  function H2({
    children,
    className,
    id,
    ...props
  }: ComponentPropsWithoutRef<"h2">) {
    const text = flattenText(children).trim()
    const resolvedId = id ?? slugify(text)
    return (
      <h2
        {...props}
        id={resolvedId}
        data-heading={text}
        className={cn(
          "group/heading mt-10 scroll-mt-24 text-2xl font-semibold tracking-tight text-foreground",
          className,
        )}
      >
        {children}
        <HeadingAnchor slug={slug} id={resolvedId} label={text || resolvedId} />
      </h2>
    )
  }

  function H3({
    children,
    className,
    id,
    ...props
  }: ComponentPropsWithoutRef<"h3">) {
    const text = flattenText(children).trim()
    const resolvedId = id ?? slugify(text)
    return (
      <h3
        {...props}
        id={resolvedId}
        data-heading={text}
        className={cn(
          "group/heading mt-6 scroll-mt-24 text-base font-semibold text-foreground",
          className,
        )}
      >
        {children}
        <HeadingAnchor slug={slug} id={resolvedId} label={text || resolvedId} />
      </h3>
    )
  }

  return {
    h1: H1,
    h2: H2,
    h3: H3,
    p: P,
    ul: Ul,
    ol: Ol,
    li: Li,
    a: A,
    pre: Pre,
    code: Code,
  }
}

/*
 * "Copy page as markdown" serialises the rendered guide. The MDX source is
 * not importable as text (the MDX plugin compiles every .mdx request), and
 * the rendered DOM is the honest current state of the page anyway.
 */
function inlineMarkdown(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? ""
  if (!(node instanceof HTMLElement)) return ""

  const tag = node.tagName
  if (tag === "CODE") return `\`${node.textContent ?? ""}\``
  if (tag === "A") {
    // The heading "#" affordance is chrome, not prose.
    if (node.getAttribute("aria-label")?.startsWith("Link to section")) return ""
    const text = node.textContent?.trim() ?? ""
    const href = node.getAttribute("href") ?? ""
    return href ? `[${text}](${href})` : text
  }
  if (tag === "STRONG" || tag === "B") {
    return `**${Array.from(node.childNodes).map(inlineMarkdown).join("")}**`
  }
  if (tag === "EM" || tag === "I") {
    return `*${Array.from(node.childNodes).map(inlineMarkdown).join("")}*`
  }
  return Array.from(node.childNodes).map(inlineMarkdown).join("")
}

function listMarkdown(list: Element, depth = 0): string {
  const ordered = list.tagName === "OL"
  const items = Array.from(list.children).filter((el) => el.tagName === "LI")
  const lines = items.map((item, index) => {
    const marker = ordered ? `${index + 1}.` : "-"
    const body = Array.from(item.childNodes)
      .filter(
        (child) =>
          !(
            child instanceof HTMLElement &&
            (child.tagName === "UL" || child.tagName === "OL")
          ),
      )
      .map(inlineMarkdown)
      .join("")
      .trim()
    const nested = Array.from(item.children).find(
      (el) => el.tagName === "UL" || el.tagName === "OL",
    )
    const line = `${"  ".repeat(depth)}${marker} ${body}`
    return nested ? `${line}\n${listMarkdown(nested, depth + 1).trimEnd()}` : line
  })
  return `${lines.join("\n")}\n\n`
}

function blockMarkdown(element: Element): string {
  const tag = element.tagName

  if (/^H[1-6]$/.test(tag)) {
    const level = Number(tag.charAt(1))
    return `${"#".repeat(level)} ${inlineMarkdown(element).trim()}\n\n`
  }
  if (tag === "P") return `${inlineMarkdown(element).trim()}\n\n`
  if (tag === "UL" || tag === "OL") return listMarkdown(element)
  if (tag === "PRE") {
    const code = element.querySelector("code") ?? element
    const language =
      code.className.match(/language-([-\w]+)/)?.[1] ?? ""
    const source = (code.textContent ?? "").replace(/\s+$/, "")
    return `\`\`\`${language}\n${source}\n\`\`\`\n\n`
  }
  if (tag === "HR") return "---\n\n"
  if (tag === "BLOCKQUOTE") {
    const quote = Array.from(element.childNodes)
      .map((child) =>
        child instanceof HTMLElement ? blockMarkdown(child) : (child.textContent ?? ""),
      )
      .join("")
      .trim()
    return `${quote
      .split("\n")
      .map((line) => `> ${line}`)
      .join("\n")}\n\n`
  }
  if (tag === "DIV" || tag === "SECTION" || tag === "ARTICLE") {
    return Array.from(element.children).map(blockMarkdown).join("")
  }
  return ""
}

function articleToMarkdown(root: HTMLElement | null): string {
  if (!root) return ""
  return `${Array.from(root.children)
    .map(blockMarkdown)
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim()}\n`
}

function CopyPageAction({
  markdown,
  className,
}: {
  markdown: string
  className?: string
}) {
  const { state, copy } = useCopyFeedback()
  const label =
    state === "copied"
      ? "Copied"
      : state === "failed"
        ? "Copy failed"
        : "Copy page"

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => void copy(markdown)}
      aria-label="Copy this page as markdown"
      className={cn(
        "h-11 min-w-[7.5rem] justify-center gap-1.5 px-2.5 text-xs sm:h-8",
        className,
      )}
    >
      {state === "copied" ? (
        <CheckIcon aria-hidden className="size-3.5" />
      ) : (
        <Copy aria-hidden size={14} weight="light" />
      )}
      <span aria-live="polite">{label}</span>
    </Button>
  )
}

function GuideSkeleton() {
  return (
    <>
      <div aria-hidden className="flex flex-col gap-3 pt-4">
        <div className="h-8 w-2/3 animate-pulse rounded bg-muted motion-reduce:animate-none" />
        <div className="h-4 w-full animate-pulse rounded bg-muted motion-reduce:animate-none" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-muted motion-reduce:animate-none" />
      </div>
      <span className="sr-only">Loading guide…</span>
    </>
  )
}

/* Fires once the lazy guide has mounted inside Suspense, so the TOC and
   markdown snapshot build from the rendered guide, not the fallback. */
function GuideReady({ onReady }: { onReady: () => void }) {
  useLayoutEffect(() => {
    onReady()
  }, [onReady])
  return null
}

export function MdxDoc({
  slug,
  showBackToTop = true,
}: {
  slug: string
  showBackToTop?: boolean
}) {
  const Content = guideComponent(slug)
  const [guideReadySlug, setGuideReadySlug] = useState("")
  const markGuideReady = useCallback(() => setGuideReadySlug(slug), [slug])

  const components = useMemo(() => createComponents(slug), [slug])
  const contentRef = useRef<HTMLElement | null>(null)
  const mobileTocRef = useRef<HTMLDetailsElement | null>(null)
  const [headings, setHeadings] = useState<TocHeading[]>([])
  const [activeId, setActiveId] = useState("")
  const [markdown, setMarkdown] = useState("")

  const jump = useCallback((id: string) => {
    scrollToHeading(id)
    commitSection(id)
    setActiveId(id)
  }, [])

  /* A new slug clears the previous guide's TOC/markdown while its chunk
     loads; stale headings must never point at the wrong page. */
  useEffect(() => {
    setHeadings([])
    setMarkdown("")
    setActiveId("")
  }, [slug])

  /* Build the TOC and the markdown snapshot from the rendered guide.
     Layout effect, gated on the lazy guide having mounted (GuideReady):
     both are ready before the first paint of the loaded guide, so the
     sidebar and the copy action never pop in late. */
  useLayoutEffect(() => {
    if (guideReadySlug !== slug) return
    const root = contentRef.current
    if (!root) return
    const seen = new Set<string>()
    const next: TocHeading[] = []
    root
      .querySelectorAll<HTMLElement>("h2[id], h3[id]")
      .forEach((element) => {
        if (!element.id || seen.has(element.id)) return
        seen.add(element.id)
        const text =
          element.dataset.heading?.trim() ||
          element.textContent?.replace(/\s*#\s*$/, "").trim() ||
          element.id
        next.push({
          id: element.id,
          text,
          level: element.tagName === "H2" ? 2 : 3,
        })
      })
    setHeadings(next)
    setActiveId((current) => current || next[0]?.id || "")
    setMarkdown(articleToMarkdown(root))
  }, [slug, guideReadySlug])

  /* Active-section highlighting: last heading above the sticky header. */
  useEffect(() => {
    if (headings.length === 0) return
    let frame = 0

    const update = () => {
      frame = 0
      const offset = 96
      let current = headings[0].id
      for (const heading of headings) {
        const element = document.getElementById(heading.id)
        if (!element) continue
        if (element.getBoundingClientRect().top <= offset) current = heading.id
        else break
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8
      ) {
        current = headings[headings.length - 1].id
      }
      setActiveId(current)
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [headings])

  /* Honour a shared /docs/<slug>?section=… link once per page load.
     Any later in-app navigation drops a now-stale section parameter. */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const section = params.get(SECTION_PARAM)
    if (!section) return

    const isInitialDeepLink =
      slug === INITIAL_DOC_SLUG &&
      section === INITIAL_SECTION &&
      !initialSectionApplied

    if (!isInitialDeepLink) {
      clearSectionParam()
      return
    }

    const frame = window.requestAnimationFrame(() => {
      initialSectionApplied = true
      if (document.getElementById(section)) {
        scrollToHeading(section)
        setActiveId(section)
      } else {
        clearSectionParam()
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [slug])

  function handleMobileTocClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault()
    // Close first so the scroll target is measured in its final position.
    mobileTocRef.current?.removeAttribute("open")
    window.requestAnimationFrame(() => jump(id))
  }

  if (!Content) {
    return (
      <div className="py-16">
        <p className="text-micro">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
          No guide for “{slug}” yet
        </h1>
        <p className="mt-3 max-w-md font-normal text-muted-foreground">
          This MDX doc has not been written yet. Guides live in src/docs/mdx and
          appear here once a file matching this slug exists.
        </p>
      </div>
    )
  }

  const tocLinks = headings.map((heading) => (
    <a
      key={heading.id}
      href={sectionHref(slug, heading.id)}
      onClick={(event) => {
        event.preventDefault()
        jump(heading.id)
      }}
      aria-current={activeId === heading.id ? "location" : undefined}
      className={cn(
        "relative block py-1.5 pr-2 text-sm font-normal outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
        heading.level === 3 ? "pl-6 text-xs" : "pl-3",
        activeId === heading.id
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 left-0 h-4 w-px -translate-y-1/2 bg-foreground transition-opacity duration-200 ease-[var(--ease-snappy)]",
          activeId === heading.id ? "opacity-100" : "opacity-0",
        )}
      />
      {heading.text}
    </a>
  ))

  return (
    <>
      {createPortal(
        <>
          <ScrollProgress />
          {showBackToTop ? <BackToTop /> : null}
          <ShortcutsDialog />
        </>,
        document.body,
      )}

      <div className="relative">
        <div className="xl:grid xl:grid-cols-[minmax(0,62ch)_12rem] xl:justify-between xl:gap-8">
          <div className="min-w-0">
            <div className="flex items-center justify-end gap-2 xl:hidden">
              {markdown ? <CopyPageAction markdown={markdown} /> : null}
            </div>

            {headings.length > 0 ? (
              <details
                ref={mobileTocRef}
                className="group/toc mt-3 xl:hidden"
              >
                <summary className="text-micro flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-lg outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-2">
                    On this page
                    <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {headings.length}
                    </span>
                  </span>
                  <ChevronDownIcon
                    aria-hidden
                    className="size-4 text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-open/toc:rotate-180"
                  />
                </summary>
                <nav
                  aria-label="On this page"
                  className="mt-2 border-l border-border/30 pb-2 pl-2"
                >
                  {headings.map((heading) => (
                    <a
                      key={heading.id}
                      href={sectionHref(slug, heading.id)}
                      onClick={(event) =>
                        handleMobileTocClick(event, heading.id)
                      }
                      aria-current={
                        activeId === heading.id ? "location" : undefined
                      }
                      className={cn(
                        "flex min-h-11 items-center pr-2 text-sm font-normal outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        heading.level === 3 ? "pl-6 text-xs" : "pl-3",
                        activeId === heading.id
                          ? "text-foreground"
                          : "text-muted-foreground",
                      )}
                    >
                      {heading.text}
                    </a>
                  ))}
                </nav>
              </details>
            ) : null}

            <article ref={contentRef} className="min-w-0 max-w-[62ch] pb-10">
              <MDXProvider components={components}>
                {/* With jsxImportSource "react" the compiled MDX reads
                    components from props, so pass the mapping explicitly. */}
                <Suspense fallback={<GuideSkeleton />}>
                  <Content components={components} />
                  <GuideReady onReady={markGuideReady} />
                </Suspense>
              </MDXProvider>
            </article>
          </div>

          <aside className="hidden self-start xl:sticky xl:top-24 xl:block">
            {headings.length > 0 ? (
              <>
                <p className="text-micro flex items-center gap-2">
                  On this page
                  <span className="font-dotmatrix text-[0.65rem]">
                    {headings.length}
                  </span>
                </p>
                <nav
                  aria-label="On this page"
                  className="mt-3 flex max-h-[calc(100svh-14rem)] flex-col overflow-y-auto pb-1"
                >
                  {tocLinks}
                </nav>
              </>
            ) : null}
            {markdown ? (
              <CopyPageAction
                markdown={markdown}
                className="mt-5 w-full justify-start"
              />
            ) : null}
          </aside>
        </div>
      </div>
    </>
  )
}
