import * as React from "react"

import {
  AdobeIcon,
  AlibabaIcon,
  AmazonIcon,
  AnthropicIcon,
  AnysphereIcon,
  AppleIcon,
  BaiduIcon,
  ByteDanceIcon,
  CohereIcon,
  DatabricksIcon,
  DeepSeekIcon,
  ElevenLabsIcon,
  FireworksIcon,
  GoogleIcon,
  GroqIcon,
  HuggingFaceIcon,
  IBMIcon,
  MetaIcon,
  MicrosoftIcon,
  MidjourneyIcon,
  MiniMaxIcon,
  MistralIcon,
  MoonshotIcon,
  NvidiaIcon,
  OllamaIcon,
  OpenAIIcon,
  OpenRouterIcon,
  PerplexityIcon,
  PineconeIcon,
  QwenIcon,
  ReplicateIcon,
  RunwayIcon,
  SalesforceIcon,
  ScaleIcon,
  SnowflakeIcon,
  StabilityIcon,
  SunoIcon,
  TencentIcon,
  TogetherIcon,
  XAIIcon,
  CheckIcon,
  SearchIcon,
  XIcon,
  type IconComponent,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Input } from "../input/input"

import { providerIconsVariants, type ProviderIconsVariantProps } from "./provider-icons.variants"
import type { ProviderIconEntry, ProviderIconsProps } from "./provider-icons.types"

/** The built-in 40 AI provider marks shipped in `@kumi/icons`. */
const DEFAULT_PROVIDER_ICONS: ProviderIconEntry[] = [
  { id: "anthropic", label: "Anthropic", semantic: "anthropic", exportName: "AnthropicIcon", icon: AnthropicIcon },
  { id: "openai", label: "OpenAI", semantic: "openai", exportName: "OpenAIIcon", icon: OpenAIIcon },
  { id: "google", label: "Google", semantic: "google", exportName: "GoogleIcon", icon: GoogleIcon },
  { id: "xai", label: "xAI", semantic: "xai", exportName: "XAIIcon", icon: XAIIcon },
  { id: "mistral", label: "Mistral", semantic: "mistral", exportName: "MistralIcon", icon: MistralIcon },
  { id: "deepseek", label: "DeepSeek", semantic: "deepseek", exportName: "DeepSeekIcon", icon: DeepSeekIcon },
  { id: "meta", label: "Meta", semantic: "meta", exportName: "MetaIcon", icon: MetaIcon },
  { id: "cohere", label: "Cohere", semantic: "cohere", exportName: "CohereIcon", icon: CohereIcon },
  { id: "groq", label: "Groq", semantic: "groq", exportName: "GroqIcon", icon: GroqIcon },
  { id: "perplexity", label: "Perplexity", semantic: "perplexity", exportName: "PerplexityIcon", icon: PerplexityIcon },
  { id: "qwen", label: "Qwen", semantic: "qwen", exportName: "QwenIcon", icon: QwenIcon },
  { id: "microsoft", label: "Microsoft", semantic: "microsoft", exportName: "MicrosoftIcon", icon: MicrosoftIcon },
  { id: "amazon", label: "Amazon", semantic: "amazon", exportName: "AmazonIcon", icon: AmazonIcon },
  { id: "apple", label: "Apple", semantic: "apple", exportName: "AppleIcon", icon: AppleIcon },
  { id: "nvidia", label: "NVIDIA", semantic: "nvidia", exportName: "NvidiaIcon", icon: NvidiaIcon },
  { id: "baidu", label: "Baidu", semantic: "baidu", exportName: "BaiduIcon", icon: BaiduIcon },
  { id: "bytedance", label: "ByteDance", semantic: "bytedance", exportName: "ByteDanceIcon", icon: ByteDanceIcon },
  { id: "alibaba", label: "Alibaba", semantic: "alibaba", exportName: "AlibabaIcon", icon: AlibabaIcon },
  { id: "tencent", label: "Tencent", semantic: "tencent", exportName: "TencentIcon", icon: TencentIcon },
  { id: "moonshot", label: "Moonshot", semantic: "moonshot", exportName: "MoonshotIcon", icon: MoonshotIcon },
  { id: "minimax", label: "MiniMax", semantic: "minimax", exportName: "MiniMaxIcon", icon: MiniMaxIcon },
  { id: "elevenlabs", label: "ElevenLabs", semantic: "elevenlabs", exportName: "ElevenLabsIcon", icon: ElevenLabsIcon },
  { id: "huggingface", label: "Hugging Face", semantic: "huggingface", exportName: "HuggingFaceIcon", icon: HuggingFaceIcon },
  { id: "adobe", label: "Adobe", semantic: "adobe", exportName: "AdobeIcon", icon: AdobeIcon },
  { id: "salesforce", label: "Salesforce", semantic: "salesforce", exportName: "SalesforceIcon", icon: SalesforceIcon },
  { id: "ibm", label: "IBM", semantic: "ibm", exportName: "IBMIcon", icon: IBMIcon },
  { id: "snowflake", label: "Snowflake", semantic: "snowflake", exportName: "SnowflakeIcon", icon: SnowflakeIcon },
  { id: "databricks", label: "Databricks", semantic: "databricks", exportName: "DatabricksIcon", icon: DatabricksIcon },
  { id: "ollama", label: "Ollama", semantic: "ollama", exportName: "OllamaIcon", icon: OllamaIcon },
  { id: "replicate", label: "Replicate", semantic: "replicate", exportName: "ReplicateIcon", icon: ReplicateIcon },
  { id: "cursor", label: "Cursor", semantic: "anysphere", exportName: "AnysphereIcon", icon: AnysphereIcon },
  { id: "suno", label: "Suno", semantic: "suno", exportName: "SunoIcon", icon: SunoIcon },
  { id: "openrouter", label: "OpenRouter", semantic: "openrouter", exportName: "OpenRouterIcon", icon: OpenRouterIcon },
  { id: "stability", label: "Stability AI", semantic: "stability", exportName: "StabilityIcon", icon: StabilityIcon },
  { id: "midjourney", label: "Midjourney", semantic: "midjourney", exportName: "MidjourneyIcon", icon: MidjourneyIcon },
  { id: "runway", label: "Runway", semantic: "runway", exportName: "RunwayIcon", icon: RunwayIcon },
  { id: "pinecone", label: "Pinecone", semantic: "pinecone", exportName: "PineconeIcon", icon: PineconeIcon },
  { id: "together", label: "Together AI", semantic: "together", exportName: "TogetherIcon", icon: TogetherIcon },
  { id: "scale", label: "Scale AI", semantic: "scale", exportName: "ScaleIcon", icon: ScaleIcon },
  { id: "fireworks", label: "Fireworks AI", semantic: "fireworks", exportName: "FireworksIcon", icon: FireworksIcon },
]

const SIZES = [16, 20, 24, 32] as const

function ProviderIcons({
  providers = DEFAULT_PROVIDER_ICONS,
  title = "AI provider icons",
  onCopy,
  className,
  variant,
  size: density,
  ...props
}: ProviderIconsProps & ProviderIconsVariantProps) {
  const [query, setQuery] = React.useState("")
  const [iconSize, setIconSize] = React.useState<number>(24)
  const [copiedId, setCopiedId] = React.useState<string | null>(null)
  const copyTimer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  const normalizedQuery = query.trim().toLowerCase()
  const visible = providers.filter(
    (entry) =>
      !normalizedQuery ||
      `${entry.label} ${entry.semantic} ${entry.exportName}`.toLowerCase().includes(normalizedQuery),
  )

  function copyEntry(entry: ProviderIconEntry) {
    navigator.clipboard
      ?.writeText(`import { ${entry.exportName} } from "@kumi/icons"`)
      .catch(() => {})
    onCopy?.(entry)
    setCopiedId(entry.id)
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopiedId(null), 1600)
  }

  return (
    <div
      data-slot="provider-icons"
      className={cn(providerIconsVariants({ variant, size: density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-normal text-foreground">{title}</p>
          <p className="mt-0.5 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            {providers.length} providers · click to copy import
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-border/40 bg-muted/30 p-1" role="radiogroup" aria-label="Icon size">
          {SIZES.map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={iconSize === value}
              aria-label={`${value} pixels`}
              onClick={() => setIconSize(value)}
              className={cn(
                "min-h-8 min-w-9 rounded-full px-2 font-dotmatrix text-[0.7rem] tabular-nums outline-none transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                iconSize === value
                  ? "bg-brand text-brand-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <SearchIcon
          aria-hidden
          size={16}
          weight="light"
          className="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("")
          }}
          placeholder="Search providers…"
          aria-label="Search providers"
          className="pr-10 pl-9"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-1 grid min-h-9 min-w-9 -translate-y-1/2 place-items-center rounded-md text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            <XIcon size={14} weight="light" aria-hidden />
          </button>
        ) : null}
      </div>

      {visible.length ? (
        <div className="grid grid-cols-2 gap-2 min-[420px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5">
          {visible.map((entry) => {
            const Icon: IconComponent = entry.icon
            const copied = copiedId === entry.id
            return (
              <button
                key={entry.id}
                type="button"
                data-provider={entry.id}
                onClick={() => copyEntry(entry)}
                aria-label={`Copy import for ${entry.label}: ${entry.exportName}`}
                className="group flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl border border-border/35 bg-background/40 px-2 py-3 outline-none transition-[border-color,background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:border-brand/60 hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                <span className="grid size-10 place-items-center text-foreground transition-transform duration-200 ease-[var(--ease-snappy)] group-hover:scale-110 motion-reduce:transition-none">
                  {copied ? (
                    <CheckIcon size={18} weight="light" aria-hidden className="text-rx-emerald" />
                  ) : (
                    <Icon size={iconSize} weight="light" aria-hidden />
                  )}
                </span>
                <span className="max-w-full truncate text-xs font-normal text-foreground">{entry.label}</span>
                <span className="max-w-full truncate font-dotmatrix text-[0.6rem] tracking-wide text-muted-foreground uppercase">
                  {copied ? "Copied" : entry.exportName}
                </span>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border/50 px-4 py-10 text-center">
          <p className="text-sm font-normal text-foreground">No providers match “{query}”</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="inline-flex min-h-9 items-center rounded-md px-2 text-xs font-normal text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            Clear search
          </button>
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {copiedId ? "Import snippet copied" : ""}
      </p>
    </div>
  )
}

export { ProviderIcons, DEFAULT_PROVIDER_ICONS }
