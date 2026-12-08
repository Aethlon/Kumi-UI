import type { ReactNode } from "react"

declare module "*.mdx" {
  const MDXComponent: (props: Record<string, unknown>) => ReactNode
  export default MDXComponent
}
