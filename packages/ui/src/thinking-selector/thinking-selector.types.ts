import type * as React from "react"

export type ThinkingLevel = "low" | "medium" | "high" | "extra" | "max" | "ultra"

export type ThinkingProviderId =
  | "anthropic"
  | "openai"
  | "google"
  | "xai"
  | "mistral"
  | "deepseek"
  | "qwen"
  | "groq"
  | "cohere"
  | "perplexity"
  | "meta"

export interface ThinkingModel {
  /** Stable model id, also used in the selection payload. */
  id: string
  name: string
  provider: ThinkingProviderId
  /** Short capability line, e.g. `"200K context · SWE frontier"`. */
  detail?: string
  /** Input price per 1M tokens (USD). */
  priceIn?: number
  /** Output price per 1M tokens (USD). */
  priceOut?: number
  /** Whether the model supports extended thinking. Defaults to false. */
  thinking?: boolean
  /** Highest thinking level this model allows. Defaults to `"max"`. */
  maxThinking?: ThinkingLevel
  badges?: string[]
}

export interface ThinkingSelection {
  modelId: string
  thinking: ThinkingLevel
}

export interface ThinkingProvider {
  id: ThinkingProviderId
  name: string
}

export interface ThinkingSelectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Models to pick from, grouped by `provider`. Defaults to a built-in multi-provider set. */
  models?: ThinkingModel[]
  /** Controlled selection. */
  value?: ThinkingSelection
  /** Initial selection for uncontrolled use. */
  defaultValue?: ThinkingSelection
  /** Fired whenever the model or thinking level changes. */
  onChange?: (selection: ThinkingSelection) => void
  /** Card title. Defaults to `"Model & thinking"`. */
  title?: React.ReactNode
}
