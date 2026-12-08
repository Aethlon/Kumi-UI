import {
  Children,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ComponentType,
  type ReactNode,
} from "react"

import { MDXProvider } from "@mdx-js/react"

import { SyntaxCode } from "../SyntaxCode"

type MdxModule = {
  default: ComponentType<Record<string, unknown>>
}

const modules = import.meta.glob("../../../packages/ui/src/*/docs/*.mdx", {
  eager: true,
}) as unknown as Record<string, MdxModule>

/* ".../button/docs/button.mdx" -> "button" */
const guideSlug = (path: string) => path.split("/").at(-3) ?? ""

export const MDX_SLUGS: string[] = Object.keys(modules)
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

function H1(props: ComponentPropsWithoutRef<"h1">) {
  return (
    <h1
      className="mt-2 text-4xl font-semibold tracking-tight text-foreground"
      {...props}
    />
  )
}

function H2(props: ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      className="mt-10 text-2xl font-semibold tracking-tight text-foreground"
      {...props}
    />
  )
}

function H3(props: ComponentPropsWithoutRef<"h3">) {
  return (
    <h3
      className="mt-6 text-base font-semibold text-foreground"
      {...props}
    />
  )
}

function P(props: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className="mt-4 text-base leading-relaxed font-normal text-muted-foreground"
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
      <SyntaxCode
        code={fenced.code}
        language={fenced.language ?? "plaintext"}
        className="mt-6 rounded-2xl bg-card px-5 py-4 shadow-[var(--shadow-card)]"
      />
    )
  }
  return (
    <pre
      className="mt-6 overflow-x-auto rounded-2xl bg-card px-5 py-4 font-dotmatrix text-xs leading-6 text-muted-foreground shadow-[var(--shadow-card)]"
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

const components = {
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

export function MdxDoc({ slug }: { slug: string }) {
  const entry = Object.entries(modules).find(([path]) =>
    path.endsWith(`/${slug}.mdx`),
  )
  const Content = entry?.[1].default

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

  return (
    <MDXProvider components={components}>
      <article className="pb-10">
        {/* With jsxImportSource "react" the compiled MDX reads components
            from props, so pass the mapping explicitly as well. */}
        <Content components={components} />
      </article>
    </MDXProvider>
  )
}
