import * as React from "react"

import { cn } from "@kumi/utils"

import { articleVariants, type ArticleVariantProps } from "./article.variants"
import type { ArticleProps } from "./article.types"

function Article({
  className,
  variant,
  size,
  children,
  ...props
}: ArticleProps & ArticleVariantProps) {
  return (
    <article
      data-slot="article"
      className={cn(articleVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </article>
  )
}

function ArticleHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="article-header"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

function ArticleTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="article-title"
      className={cn(
        "text-xl font-semibold tracking-tight text-balance text-foreground sm:text-2xl",
        className,
      )}
      {...props}
    />
  )
}

function ArticleMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="article-meta"
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 font-dotmatrix text-xs text-muted-foreground",
        className,
      )}
      {...props}
    />
  )
}

function ArticleFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      data-slot="article-footer"
      className={cn(
        "mt-6 flex flex-wrap items-center gap-2 border-t border-border/35 pt-4",
        className,
      )}
      {...props}
    />
  )
}

export { Article, ArticleHeader, ArticleTitle, ArticleMeta, ArticleFooter }
