import * as React from "react"

import {
  AnthropicIcon,
  CheckIcon,
  CohereIcon,
  CoinsIcon,
  DeepSeekIcon,
  EyeIcon,
  GoogleIcon,
  GroqIcon,
  LayersIcon,
  LockIcon,
  MetaIcon,
  MistralIcon,
  OpenAIIcon,
  PerplexityIcon,
  PlusIcon,
  QwenIcon,
  SearchIcon,
  SparkleIcon,
  StarIcon,
  WrenchIcon,
  XAIIcon,
  XIcon,
  ZapIcon,
  type IconComponent,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Input } from "../input/input"

import { thinkingSelectorVariants, type ThinkingSelectorVariantProps } from "./thinking-selector.variants"
import type {
  ThinkingLevel,
  ThinkingModel,
  ThinkingProvider,
  ThinkingProviderId,
  ThinkingSelection,
  ThinkingSelectorProps,
} from "./thinking-selector.types"

export const THINKING_PROVIDERS: ThinkingProvider[] = [
  { id: "anthropic", name: "Anthropic" },
  { id: "openai", name: "OpenAI" },
  { id: "google", name: "Google" },
  { id: "xai", name: "xAI" },
  { id: "mistral", name: "Mistral" },
  { id: "deepseek", name: "DeepSeek" },
  { id: "qwen", name: "Qwen" },
  { id: "groq", name: "Groq" },
  { id: "cohere", name: "Cohere" },
  { id: "perplexity", name: "Perplexity" },
  { id: "meta", name: "Meta" },
]

export const DEFAULT_THINKING_MODELS: ThinkingModel[] = [
  {
    id: "claude-sonnet-4-5",
    name: "Claude Sonnet 4.5",
    provider: "anthropic",
    detail: "200K context · SWE frontier",
    priceIn: 3,
    priceOut: 15,
    thinking: true,
    badges: ["Thinking", "Vision", "Tools"],
  },
  {
    id: "claude-opus-4-1",
    name: "Claude Opus 4.1",
    provider: "anthropic",
    detail: "200K context · deepest reasoning",
    priceIn: 15,
    priceOut: 75,
    thinking: true,
    badges: ["Thinking", "Vision", "Tools"],
  },
  {
    id: "claude-haiku-4-5",
    name: "Claude Haiku 4.5",
    provider: "anthropic",
    detail: "200K context · fastest Claude",
    priceIn: 1,
    priceOut: 5,
    thinking: true,
    maxThinking: "medium",
    badges: ["Thinking", "Tools"],
  },
  {
    id: "gpt-5",
    name: "GPT-5",
    provider: "openai",
    detail: "400K context · frontier all-rounder",
    priceIn: 1.25,
    priceOut: 10,
    thinking: true,
    badges: ["Reasoning", "Vision", "Tools"],
  },
  {
    id: "gpt-5-mini",
    name: "GPT-5 Mini",
    provider: "openai",
    detail: "400K context · great value",
    priceIn: 0.25,
    priceOut: 2,
    badges: ["Vision", "Tools"],
  },
  {
    id: "gemini-2-5-pro",
    name: "Gemini 2.5 Pro",
    provider: "google",
    detail: "1M context · long reads",
    priceIn: 1.25,
    priceOut: 10,
    thinking: true,
    badges: ["Thinking", "Vision"],
  },
  {
    id: "gemini-2-5-flash",
    name: "Gemini 2.5 Flash",
    provider: "google",
    detail: "1M context · fastest Gemini",
    priceIn: 0.3,
    priceOut: 2.5,
    thinking: true,
    maxThinking: "extra",
    badges: ["Thinking", "Vision"],
  },
  {
    id: "grok-4",
    name: "Grok 4",
    provider: "xai",
    detail: "256K context · live search",
    priceIn: 3,
    priceOut: 15,
    thinking: true,
    badges: ["Reasoning", "Tools"],
  },
  {
    id: "mistral-large-3",
    name: "Mistral Large 3",
    provider: "mistral",
    detail: "256K context · EU sovereign",
    priceIn: 2,
    priceOut: 6,
    badges: ["Tools"],
  },
  {
    id: "mistral-medium-3-1",
    name: "Mistral Medium 3.1",
    provider: "mistral",
    detail: "128K context · balanced",
    priceIn: 0.4,
    priceOut: 2,
    badges: ["Tools"],
  },
  {
    id: "deepseek-v3-2",
    name: "DeepSeek V3.2",
    provider: "deepseek",
    detail: "128K context · open weights",
    priceIn: 0.27,
    priceOut: 1.1,
    thinking: true,
    badges: ["Thinking", "Tools"],
  },
  {
    id: "deepseek-r1",
    name: "DeepSeek R1",
    provider: "deepseek",
    detail: "128K context · reasoning specialist",
    priceIn: 0.55,
    priceOut: 2.19,
    thinking: true,
    maxThinking: "extra",
    badges: ["Thinking"],
  },
  {
    id: "qwen3-max",
    name: "Qwen3 Max",
    provider: "qwen",
    detail: "256K context · flagship",
    priceIn: 1.2,
    priceOut: 6,
    thinking: true,
    badges: ["Thinking", "Vision", "Tools"],
  },
  {
    id: "qwen3-coder",
    name: "Qwen3 Coder",
    provider: "qwen",
    detail: "256K context · agentic coding",
    priceIn: 0.9,
    priceOut: 3.6,
    badges: ["Tools"],
  },
  {
    id: "groq-llama-4",
    name: "Llama 4 Maverick",
    provider: "groq",
    detail: "1M context · fastest inference",
    priceIn: 0.2,
    priceOut: 0.6,
    badges: ["Vision", "Tools"],
  },
  {
    id: "cohere-command-a",
    name: "Command A",
    provider: "cohere",
    detail: "256K context · enterprise RAG",
    priceIn: 2.5,
    priceOut: 10,
    badges: ["Tools"],
  },
  {
    id: "sonar-pro",
    name: "Sonar Pro",
    provider: "perplexity",
    detail: "200K context · live web search",
    priceIn: 3,
    priceOut: 15,
    badges: ["Tools"],
  },
  {
    id: "sonar-reasoning",
    name: "Sonar Reasoning",
    provider: "perplexity",
    detail: "128K context · cited answers",
    priceIn: 1,
    priceOut: 5,
    thinking: true,
    maxThinking: "high",
    badges: ["Thinking"],
  },
  {
    id: "llama-4-maverick",
    name: "Llama 4 Maverick",
    provider: "meta",
    detail: "1M context · multimodal",
    priceIn: 0.2,
    priceOut: 0.6,
    badges: ["Vision", "Tools"],
  },
  {
    id: "llama-4-scout",
    name: "Llama 4 Scout",
    provider: "meta",
    detail: "10M context · long documents",
    priceIn: 0.11,
    priceOut: 0.34,
    badges: ["Vision"],
  },
]

const LEVELS: { id: ThinkingLevel; label: string }[] = [
  { id: "low", label: "Low" },
  { id: "medium", label: "Medium" },
  { id: "high", label: "High" },
  { id: "extra", label: "Extra High" },
  { id: "max", label: "Max" },
  { id: "ultra", label: "Ultra" },
]

const LEVEL_INDEX: Record<ThinkingLevel, number> = {
  low: 0,
  medium: 1,
  high: 2,
  extra: 3,
  max: 4,
  ultra: 5,
}

const LEVEL_BY_INDEX: ThinkingLevel[] = ["low", "medium", "high", "extra", "max", "ultra"]

const PROVIDER_ICONS: Record<ThinkingProviderId, IconComponent> = {
  anthropic: AnthropicIcon,
  openai: OpenAIIcon,
  google: GoogleIcon,
  xai: XAIIcon,
  mistral: MistralIcon,
  deepseek: DeepSeekIcon,
  qwen: QwenIcon,
  groq: GroqIcon,
  cohere: CohereIcon,
  perplexity: PerplexityIcon,
  meta: MetaIcon,
}

/** Provider logo mark from the `@kumi/icons` pack. */
function ProviderMark({ provider, size = 14 }: { provider: ThinkingProviderId; size?: number }) {
  const Icon = PROVIDER_ICONS[provider]
  return <Icon size={size} weight="light" aria-hidden />
}

function capabilitiesFor(model: ThinkingModel) {
  const badges = model.badges ?? []
  const context = model.detail?.match(/([\d.]+[KM]) context/i)?.[1]
  return [
    {
      icon: <SparkleIcon size={13} weight="light" aria-hidden />,
      label: "Thinking",
      value: model.thinking ? `Up to ${(model.maxThinking ?? "ultra").toUpperCase()}` : "Not supported",
    },
    {
      icon: <EyeIcon size={13} weight="light" aria-hidden />,
      label: "Vision",
      value: badges.includes("Vision") ? "Yes" : "—",
    },
    {
      icon: <WrenchIcon size={13} weight="light" aria-hidden />,
      label: "Tools",
      value: badges.includes("Tools") || badges.includes("Reasoning") ? "Yes" : "—",
    },
    {
      icon: <LayersIcon size={13} weight="light" aria-hidden />,
      label: "Context",
      value: context ?? "—",
    },
    {
      icon: <CoinsIcon size={13} weight="light" aria-hidden />,
      label: "Price",
      value:
        model.priceIn != null && model.priceOut != null
          ? `$${model.priceIn} / $${model.priceOut} per 1M`
          : "—",
    },
  ]
}

function providerName(id: ThinkingProviderId): string {
  return THINKING_PROVIDERS.find((p) => p.id === id)?.name ?? id
}

function ThinkingSelector({
  models = DEFAULT_THINKING_MODELS,
  value: controlledValue,
  defaultValue,
  onChange,
  title = "Model & thinking",
  className,
  variant,
  size,
  ...props
}: ThinkingSelectorProps & ThinkingSelectorVariantProps) {
  const [internal, setInternal] = React.useState<ThinkingSelection>(() => {
    if (defaultValue) return defaultValue
    const first = models[0]
    return { modelId: first?.id ?? "", thinking: first?.thinking ? "medium" : "low" }
  })
  const selection = controlledValue ?? internal

  const [tab, setTab] = React.useState<"all" | "favorites" | ThinkingProviderId>("all")
  const [query, setQuery] = React.useState("")
  const [showAll, setShowAll] = React.useState(false)
  const [favorites, setFavorites] = React.useState<ReadonlySet<string>>(() => new Set())
  const [hoverModel, setHoverModel] = React.useState<ThinkingModel | null>(null)
  const [previewIndex, setPreviewIndex] = React.useState<number | null>(null)
  const [access, setAccess] = React.useState<"Standard" | "Supervised">("Standard")

  const presentProviders = THINKING_PROVIDERS.filter((p) => models.some((m) => m.provider === p.id))
  const selectedModel = models.find((m) => m.id === selection.modelId) ?? models[0]
  const maxIndex = selectedModel?.thinking ? LEVEL_INDEX[selectedModel.maxThinking ?? "ultra"] : 0
  const thinking = LEVEL_BY_INDEX[Math.min(LEVEL_INDEX[selection.thinking] ?? 0, maxIndex)]
  const levelIndex = LEVEL_INDEX[thinking]
  const shownIndex = previewIndex ?? levelIndex
  const thumbPct = (shownIndex / (LEVELS.length - 1)) * 100

  const normalizedQuery = query.trim().toLowerCase()
  const filtered = models.filter((model) => {
    if (tab === "favorites" && !favorites.has(model.id)) return false
    if (tab !== "all" && tab !== "favorites" && model.provider !== tab) return false
    if (!normalizedQuery) return true
    return `${model.name} ${model.id} ${model.detail ?? ""} ${providerName(model.provider)}`
      .toLowerCase()
      .includes(normalizedQuery)
  })
  const visibleModels = showAll ? filtered : filtered.slice(0, 6)

  function emit(next: ThinkingSelection) {
    if (!controlledValue) setInternal(next)
    onChange?.(next)
  }

  function selectModel(model: ThinkingModel) {
    const cap = model.thinking ? LEVEL_INDEX[model.maxThinking ?? "ultra"] : 0
    emit({ modelId: model.id, thinking: LEVEL_BY_INDEX[Math.min(levelIndex, cap)] })
  }

  function selectLevel(level: ThinkingLevel) {
    if (!selectedModel) return
    emit({ modelId: selectedModel.id, thinking: level })
  }

  function toggleFavorite(id: string) {
    setFavorites((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const listRef = React.useRef<HTMLDivElement>(null)
  const railRefs = React.useRef(new Map<string, HTMLButtonElement>())

  function onListKeyDown(event: React.KeyboardEvent) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return
    const index = visibleModels.findIndex((m) => m.id === selectedModel?.id)
    if (index === -1) return
    event.preventDefault()
    const nextIndex =
      event.key === "ArrowDown"
        ? Math.min(visibleModels.length - 1, index + 1)
        : event.key === "ArrowUp"
          ? Math.max(0, index - 1)
          : event.key === "Home"
            ? 0
            : visibleModels.length - 1
    const next = visibleModels[nextIndex]
    if (next) {
      selectModel(next)
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[nextIndex]?.focus()
    }
  }

  function onRailKeyDown(event: React.KeyboardEvent) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return
    const tabs: ("all" | "favorites" | ThinkingProviderId)[] = [
      "all",
      "favorites",
      ...presentProviders.map((p) => p.id),
    ]
    const index = tabs.indexOf(tab)
    if (index === -1) return
    event.preventDefault()
    const nextIndex =
      event.key === "ArrowDown"
        ? (index + 1) % tabs.length
        : event.key === "ArrowUp"
          ? (index - 1 + tabs.length) % tabs.length
          : event.key === "Home"
            ? 0
            : tabs.length - 1
    const next = tabs[nextIndex]
    setTab(next)
    railRefs.current.get(next)?.focus()
  }

  function onSliderKeyDown(event: React.KeyboardEvent) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return
    event.preventDefault()
    const nextIndex =
      event.key === "ArrowRight"
        ? Math.min(maxIndex, levelIndex + 1)
        : event.key === "ArrowLeft"
          ? Math.max(0, levelIndex - 1)
          : event.key === "Home"
            ? 0
            : maxIndex
    selectLevel(LEVEL_BY_INDEX[nextIndex])
  }

  const sliderTrackRef = React.useRef<HTMLDivElement>(null)
  const draggingRef = React.useRef(false)

  function indexFromPointer(clientX: number): number {
    const track = sliderTrackRef.current
    if (!track) return levelIndex
    const rect = track.getBoundingClientRect()
    const ratio = rect.width > 0 ? (clientX - rect.left) / rect.width : 0
    return Math.round(Math.min(1, Math.max(0, ratio)) * (LEVELS.length - 1))
  }

  function onSliderPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (!selectedModel?.thinking) return
    draggingRef.current = true
    event.currentTarget.setPointerCapture?.(event.pointerId)
    const index = Math.min(indexFromPointer(event.clientX), maxIndex)
    setPreviewIndex(index)
    selectLevel(LEVEL_BY_INDEX[index])
  }

  function onSliderPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current || !selectedModel?.thinking) return
    setPreviewIndex(Math.min(indexFromPointer(event.clientX), maxIndex))
  }

  function endSliderDrag() {
    draggingRef.current = false
    setPreviewIndex(null)
  }

  if (!selectedModel) return null

  const railButton = (active: boolean) =>
    cn(
      "grid size-10 shrink-0 place-items-center rounded-xl outline-none transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
      active
        ? "bg-brand/20 text-foreground shadow-[0_0_0_1px_var(--brand)]"
        : "text-muted-foreground hover:bg-accent hover:text-foreground",
    )

  return (
    <div
      data-slot="thinking-selector"
      className={cn(thinkingSelectorVariants({ variant, size }), "overflow-hidden p-0", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <p className="truncate text-sm font-normal text-foreground">{title}</p>
        <span className="hidden shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase sm:flex">
          <ProviderMark provider={selectedModel.provider} size={13} />
          {providerName(selectedModel.provider)}
        </span>
      </div>

      <div className="relative mt-3 flex items-center px-4">
        <SearchIcon
          aria-hidden
          size={16}
          weight="light"
          className="pointer-events-none absolute left-7 z-10 text-muted-foreground"
        />
        <Input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("")
          }}
          placeholder="Search models…"
          aria-label="Search models"
          className="pr-10 pl-9"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-4 grid min-h-9 min-w-9 place-items-center rounded-md text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            <XIcon size={14} weight="light" aria-hidden />
          </button>
        ) : null}
      </div>
      <div aria-hidden className="mx-4 mt-2 h-px bg-brand/50" />

      <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
        <div
          role="tablist"
          aria-label="Provider"
          aria-orientation="vertical"
          onKeyDown={onRailKeyDown}
          className="flex max-h-80 shrink-0 flex-row gap-1 overflow-x-auto border-b border-border/30 px-3 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-col sm:overflow-x-hidden sm:overflow-y-auto sm:border-r sm:border-b-0 sm:px-2.5 sm:py-3"
        >
          <button
            ref={(node) => {
              if (node) railRefs.current.set("all", node)
            }}
            type="button"
            role="tab"
            aria-selected={tab === "all"}
            aria-label="All models"
            title="All models"
            tabIndex={tab === "all" ? 0 : -1}
            onClick={() => setTab("all")}
            className={railButton(tab === "all")}
          >
            <SparkleIcon size={17} weight="light" aria-hidden />
          </button>
          <button
            ref={(node) => {
              if (node) railRefs.current.set("favorites", node)
            }}
            type="button"
            role="tab"
            aria-selected={tab === "favorites"}
            aria-label="Favorites"
            title="Favorites"
            tabIndex={tab === "favorites" ? 0 : -1}
            onClick={() => setTab("favorites")}
            className={railButton(tab === "favorites")}
          >
            <StarIcon
              size={17}
              weight={tab === "favorites" ? "fill" : "light"}
              aria-hidden
              className={tab === "favorites" ? "text-rx-amber" : undefined}
            />
          </button>
          {presentProviders.map((provider) => (
            <button
              key={provider.id}
              ref={(node) => {
                if (node) railRefs.current.set(provider.id, node)
              }}
              type="button"
              role="tab"
              aria-selected={tab === provider.id}
              aria-label={provider.name}
              title={provider.name}
              tabIndex={tab === provider.id ? 0 : -1}
              onClick={() => setTab(provider.id)}
              className={railButton(tab === provider.id)}
            >
              <ProviderMark provider={provider.id} size={17} />
            </button>
          ))}
          <button
            type="button"
            aria-label="Focus search"
            title="Search models"
            onClick={() => {
              setTab("all")
              setQuery((value) => value || "")
              document
                .querySelector<HTMLInputElement>('[data-slot="thinking-selector"] input[type="text"]')
                ?.focus()
            }}
            className="grid size-10 shrink-0 place-items-center rounded-xl text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:mt-auto"
          >
            <PlusIcon size={17} weight="light" aria-hidden />
          </button>
        </div>

        <div className="flex min-w-0 flex-1 flex-col" onMouseLeave={() => setHoverModel(null)}>
          <div
            key={`${tab}:${normalizedQuery}`}
            ref={listRef}
            role="radiogroup"
            aria-label="Model"
            onKeyDown={onListKeyDown}
            className="flex max-h-64 flex-col gap-0.5 overflow-y-auto px-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {visibleModels.length ? (
              visibleModels.map((model) => {
                const selected = model.id === selectedModel.id
                const favorite = favorites.has(model.id)
                const modelLevel = selected
                  ? thinking
                  : model.thinking
                    ? LEVEL_BY_INDEX[Math.min(levelIndex, LEVEL_INDEX[model.maxThinking ?? "ultra"])]
                    : null
                return (
                  <div
                    key={model.id}
                    className={cn(
                      "group relative flex items-center rounded-lg transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      selected ? "bg-accent" : "hover:bg-accent/70",
                    )}
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => selectModel(model)}
                      onMouseEnter={() => setHoverModel(model)}
                      onFocus={() => setHoverModel(model)}
                      className="flex min-h-10 min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "grid size-6 shrink-0 place-items-center",
                          selected ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        <ProviderMark provider={model.provider} size={16} />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                        {model.name}
                      </span>
                      {selected ? (
                        <span className="flex shrink-0 items-center gap-1.5">
                          <span className="hidden font-normal text-xs text-muted-foreground min-[420px]:inline">
                            {LEVELS[levelIndex].label}
                          </span>
                          <span className="flex items-end gap-[2px]" aria-hidden>
                            {[0, 1, 2, 3].map((bar) => (
                              <span
                                key={bar}
                                className={cn(
                                  "w-[3px] rounded-full transition-colors duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                                  bar < levelIndex ? "bg-brand" : "bg-foreground/20",
                                )}
                                style={{ height: `${5 + bar * 2.5}px` }}
                              />
                            ))}
                          </span>
                          <CheckIcon size={14} weight="light" aria-hidden className="text-muted-foreground" />
                        </span>
                      ) : null}
                    </button>
                    <button
                      type="button"
                      aria-label={favorite ? `Remove ${model.name} from favorites` : `Add ${model.name} to favorites`}
                      aria-pressed={favorite}
                      onClick={() => toggleFavorite(model.id)}
                      className={cn(
                        "mr-1 grid size-9 shrink-0 place-items-center rounded-md outline-none transition-[opacity,color] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                        favorite
                          ? "text-rx-amber opacity-100"
                          : "text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-foreground focus-visible:opacity-100",
                      )}
                    >
                      <StarIcon size={15} weight={favorite ? "fill" : "light"} aria-hidden />
                    </button>
                    <span className="sr-only">{modelLevel ? `thinking ${modelLevel}` : ""}</span>
                  </div>
                )
              })
            ) : (
              <div className="flex flex-col items-center gap-2 px-4 py-8 text-center">
                <p className="text-sm font-normal text-foreground">
                  {tab === "favorites" ? "No favorites yet" : `No models match “${query}”`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("")
                    setTab("all")
                  }}
                  className="inline-flex min-h-9 items-center rounded-md px-2 text-xs font-normal text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                >
                  Show all models
                </button>
              </div>
            )}
          </div>

          {filtered.length > 6 ? (
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="mx-2 mb-1 inline-flex min-h-9 items-center rounded-md px-2.5 text-xs font-normal text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
            >
              {showAll ? "Show less" : "Show more"}
            </button>
          ) : null}

          <div
            aria-hidden
            className="mx-2 mb-2 flex min-h-9 items-center rounded-lg bg-muted/25 px-2.5 py-1.5"
          >
            {hoverModel ? (
              <p
                key={hoverModel.id}
                className="s02-pop-in flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs"
              >
                <span className="flex items-center gap-1.5 font-normal text-foreground">
                  <ProviderMark provider={hoverModel.provider} size={13} />
                  {hoverModel.name}
                </span>
                {capabilitiesFor(hoverModel).map((capability) => (
                  <span key={capability.label} className="flex items-center gap-1.5">
                    <span className="text-muted-foreground">{capability.icon}</span>
                    <span className="font-normal text-muted-foreground">{capability.label}</span>
                    <span className="font-dotmatrix text-[0.7rem] text-foreground tabular-nums">
                      {capability.value}
                    </span>
                  </span>
                ))}
              </p>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">
                Hover a model to see its capabilities
              </p>
            )}
          </div>
        </div>

        <div className="hidden w-48 shrink-0 flex-col border-l border-border/30 px-3 py-3 md:flex">
          <div className="flex items-baseline justify-between gap-2 px-1">
            <p className="text-sm font-normal text-foreground">Reasoning</p>
            <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
              {selectedModel.name}
            </p>
          </div>
          <div className="mt-2 flex flex-col" role="radiogroup" aria-label="Reasoning level">
            {LEVELS.map((level, index) => {
              const disabled = !selectedModel.thinking || index > maxIndex
              const active = thinking === level.id
              return (
                <button
                  key={level.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={disabled}
                  onClick={() => selectLevel(level.id)}
                  onMouseEnter={() => {
                    if (!disabled) setPreviewIndex(index)
                  }}
                  onMouseLeave={() => setPreviewIndex(null)}
                  className={cn(
                    "flex min-h-9 items-center justify-between rounded-lg px-2 text-left text-sm font-normal outline-none transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                    active
                      ? "text-foreground"
                      : disabled
                        ? "cursor-not-allowed text-muted-foreground/40"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  {level.label}
                  {active ? <CheckIcon size={14} weight="light" aria-hidden /> : null}
                </button>
              )
            })}
          </div>
          <div className="mt-auto border-t border-border/25 pt-3">
            <p className="px-1 text-xs font-normal text-muted-foreground">Cyber Access</p>
            <button
              type="button"
              onClick={() => setAccess((value) => (value === "Standard" ? "Supervised" : "Standard"))}
              aria-label={`Access mode: ${access}. Activate to switch.`}
              className="flex min-h-9 w-full items-center justify-between rounded-lg px-1 text-left text-sm font-normal text-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
            >
              {access}
              <span aria-hidden className="text-muted-foreground">
                ›
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-border/30 px-4 pt-3 pb-2">
        <p className="flex items-center gap-2 text-sm font-normal text-foreground">
          <ProviderMark provider={selectedModel.provider} size={15} />
          {selectedModel.name}
        </p>

        <div
          ref={sliderTrackRef}
          role="slider"
          tabIndex={selectedModel.thinking ? 0 : -1}
          aria-label="Thinking effort"
          aria-valuemin={0}
          aria-valuemax={LEVELS.length - 1}
          aria-valuenow={levelIndex}
          aria-valuetext={LEVELS[levelIndex].label}
          aria-disabled={!selectedModel.thinking}
          onKeyDown={onSliderKeyDown}
          onPointerDown={onSliderPointerDown}
          onPointerMove={onSliderPointerMove}
          onPointerUp={endSliderDrag}
          onPointerCancel={endSliderDrag}
          onMouseLeave={() => {
            if (!draggingRef.current) setPreviewIndex(null)
          }}
          className={cn(
            "relative mt-1 h-11 touch-none rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            selectedModel.thinking ? "cursor-pointer" : "cursor-not-allowed opacity-40",
          )}
        >
          <span aria-hidden className="absolute top-1/2 right-2 left-2 h-[3px] -translate-y-1/2 rounded-full bg-foreground/15" />
          <span
            aria-hidden
            className="absolute top-1/2 left-2 h-[3px] -translate-y-1/2 rounded-full bg-brand transition-[width] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"
            style={{ width: `calc(${thumbPct}% * 0.993)` }}
          />
          {LEVELS.map((level, index) => (
            <span
              key={level.id}
              aria-hidden
              className={cn(
                "absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                index <= shownIndex ? "bg-brand" : "bg-foreground/35",
              )}
              style={{ left: `calc(8px + ${((100 - 16) * index) / (LEVELS.length - 1)}% )` }}
            />
          ))}
          <span
            aria-hidden
            className="absolute top-1/2 z-10 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow-[var(--shadow-modal)] transition-[left] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"
            style={{ left: `calc(8px + ${((100 - 16) * shownIndex) / (LEVELS.length - 1)}% )` }}
          />
        </div>

        <div className="grid grid-cols-6" aria-hidden>
          {LEVELS.map((level, index) => (
            <span
              key={level.id}
              className={cn(
                "text-center text-xs font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                index === levelIndex ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {level.label}
            </span>
          ))}
        </div>

        {!selectedModel.thinking ? (
          <p className="mt-1.5 text-xs font-normal text-muted-foreground">
            No extended thinking on this model — effort is locked to Low.
          </p>
        ) : null}

        <div className="mt-2 flex items-center justify-between gap-2 border-t border-border/25 pt-2.5 pb-1">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-muted/50 px-2 py-1 text-xs font-normal text-foreground">
              <ZapIcon size={12} weight="fill" aria-hidden className="text-brand" />
              {levelIndex <= 1 ? "Fast" : "Deep"}
            </span>
            <span
              key={`${selectedModel.id}:${thinking}`}
              className="s02-list-in truncate font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase"
              aria-live="polite"
            >
              {selectedModel.id} · thinking {thinking}
            </span>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-xs font-normal text-rx-emerald">
            <LockIcon size={12} weight="light" aria-hidden />
            {access === "Supervised" ? "Supervised" : "Full access"}
          </span>
        </div>
      </div>
    </div>
  )
}

export { ThinkingSelector }
