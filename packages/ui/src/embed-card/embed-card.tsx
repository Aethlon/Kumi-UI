import * as React from "react"
import {
  ArrowSquareOutIcon as ArrowSquareOut,
  ArticleIcon as Article,
  AtIcon as At,
  CheckIcon as Check,
  CodeIcon as Code,
  CopyIcon as Copy,
  GlobeIcon as Globe,
  VideoCameraIcon as VideoCamera,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { embedCardVariants, type EmbedCardVariantProps } from "./embed-card.variants"
import type { EmbedCardProps, EmbedProvider } from "./embed-card.types"

const PROVIDER_LABEL: Record<EmbedProvider, string> = {
  web: "WEB",
  docs: "DOCS",
  video: "VIDEO",
  code: "CODE",
  social: "SOCIAL",
}

const PROVIDER_TILE: Record<EmbedProvider, string> = {
  web: "border-rx-sky/30 bg-rx-sky/10 text-rx-sky",
  docs: "border-rx-emerald/30 bg-rx-emerald/10 text-rx-emerald",
  video: "border-rx-rose/30 bg-rx-rose/10 text-rx-rose",
  code: "border-rx-violet/30 bg-rx-violet/10 text-rx-violet",
  social: "border-rx-amber/30 bg-rx-amber/10 text-rx-amber",
}

function ProviderGlyph({ provider, size = 20 }: { provider: EmbedProvider; size?: number }) {
  const common = { size, weight: "light" as const, "aria-hidden": true }
  switch (provider) {
    case "docs":
      return <Article {...common} />
    case "video":
      return <VideoCamera {...common} />
    case "code":
      return <Code {...common} />
    case "social":
      return <At {...common} />
    default:
      return <Globe {...common} />
  }
}

function parseEmbedUrl(url: string, fallbackHost?: string) {
  try {
    const parsed = new URL(url)
    const host = fallbackHost?.trim() || parsed.hostname.replace(/^www\./, "")
    const path = parsed.pathname && parsed.pathname !== "/" ? parsed.pathname : ""
    return { host, path }
  } catch {
    const cleaned = url
      .replace(/^[a-z][a-z0-9+.-]*:\/\//i, "")
      .replace(/^www\./, "")
    const slash = cleaned.indexOf("/")
    const host =
      fallbackHost?.trim() || (slash >= 0 ? cleaned.slice(0, slash) : cleaned)
    const path = slash >= 0 ? cleaned.slice(slash) : ""
    return { host, path }
  }
}

function copyTextFallback(text: string) {
  try {
    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.setAttribute("readonly", "")
    textarea.style.position = "fixed"
    textarea.style.opacity = "0"
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand("copy")
    textarea.remove()
  } catch {
    /* clipboard unavailable */
  }
}

function EmbedCard({
  link,
  onOpen,
  onCopyLink,
  copyable = true,
  variant,
  size,
  className,
  ...props
}: EmbedCardProps & EmbedCardVariantProps) {
  const [copied, setCopied] = React.useState(false)
  const [faviconError, setFaviconError] = React.useState(false)

  React.useEffect(() => {
    setFaviconError(false)
  }, [link.faviconUrl])

  React.useEffect(() => {
    setCopied(false)
  }, [link.url])

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(link.url)
    } catch {
      copyTextFallback(link.url)
    }
    onCopyLink?.(link)
    setCopied(true)
  }

  const provider: EmbedProvider = link.provider ?? "web"
  const { host, path } = parseEmbedUrl(link.url, link.host)
  const hostPath = host ? `${host}${path}` : path || link.url
  const showFavicon = Boolean(link.faviconUrl) && !faviconError

  return (
    <div
      {...props}
      data-slot="embed-card"
      data-provider={provider}
      data-size={size ?? "default"}
      className={cn(embedCardVariants({ variant, size }), className)}
    >
      <span
        aria-hidden
        className={cn(
          "flex shrink-0 items-center justify-center overflow-hidden rounded-lg border",
          size === "sm" ? "size-9" : "size-10 sm:size-11",
          PROVIDER_TILE[provider]
        )}
      >
        {showFavicon ? (
          <img
            src={link.faviconUrl}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setFaviconError(true)}
            className="size-5 object-contain"
          />
        ) : (
          <ProviderGlyph provider={provider} size={size === "sm" ? 18 : 20} />
        )}
      </span>

      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-center gap-2">
          <span
            title={link.url}
            className="min-w-0 flex-1 truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground"
          >
            {hostPath}
          </span>
          <Badge
            variant="outline"
            className="shrink-0 gap-1 border-border/35 bg-card font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase"
          >
            <ProviderGlyph provider={provider} size={12} />
            {PROVIDER_LABEL[provider]}
          </Badge>
        </span>

        <span
          title={link.title}
          className="line-clamp-1 text-sm font-normal text-foreground"
        >
          {link.title}
        </span>

        {link.description ? (
          <span
            className={cn(
              "line-clamp-2 text-xs font-normal text-muted-foreground sm:text-[0.8125rem]",
              size === "sm" && "line-clamp-1"
            )}
          >
            {link.description}
          </span>
        ) : null}
      </span>

      <span className="flex shrink-0 flex-col items-end gap-1">
        {onOpen ? (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Open ${link.title}`}
            onClick={() => onOpen(link)}
            className="text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
          >
            <ArrowSquareOut size={14} weight="light" aria-hidden />
          </Button>
        ) : link.url ? (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Open ${link.title} in a new tab`}
            render={<a href={link.url} target="_blank" rel="noreferrer" />}
            className="text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
          >
            <ArrowSquareOut size={14} weight="light" aria-hidden />
          </Button>
        ) : null}

        {copyable ? (
          <Button
            variant="ghost"
            size="sm"
            data-copied={copied || undefined}
            aria-label={
              copied ? `Copied link to ${link.title}` : `Copy link to ${link.title}`
            }
            onClick={handleCopy}
            className={cn(
              "w-20 justify-center text-xs text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11",
              copied && "text-brand hover:text-brand"
            )}
          >
            {copied ? (
              <span key="copied" className="s02-check-pop flex" style={{ animationDuration: "200ms" }}>
                <Check size={14} weight="light" aria-hidden className="text-brand" />
              </span>
            ) : (
              <Copy size={14} weight="light" aria-hidden />
            )}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </Button>
        ) : null}
      </span>
    </div>
  )
}

export { EmbedCard }
