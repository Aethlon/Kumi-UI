import {
  AnthropicIcon,
  ArrowUpRightIcon as ArrowUpRight,
  CohereIcon,
  DeepSeekIcon,
  GoogleIcon,
  GroqIcon,
  MetaIcon,
  MistralIcon,
  OpenAIIcon,
  PerplexityIcon,
  XAIIcon,
  type IconComponent,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { navigate } from "../../route"
import { LANDING_CONTAINER, LANDING_SECTION, Reveal } from "./shared"

const PROVIDERS: { label: string; Icon: IconComponent }[] = [
  { label: "OpenAI", Icon: OpenAIIcon },
  { label: "Anthropic", Icon: AnthropicIcon },
  { label: "Google", Icon: GoogleIcon },
  { label: "xAI", Icon: XAIIcon },
  { label: "Mistral", Icon: MistralIcon },
  { label: "Meta", Icon: MetaIcon },
  { label: "DeepSeek", Icon: DeepSeekIcon },
  { label: "Groq", Icon: GroqIcon },
  { label: "Cohere", Icon: CohereIcon },
  { label: "Perplexity", Icon: PerplexityIcon },
]

export function ProviderStripSection() {
  return (
    <section aria-label="AI provider marks included in Kumi icons" className={LANDING_SECTION}>
      <div className={cn(LANDING_CONTAINER, "py-10 sm:py-12")}>
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
              Marks for the models your agents call
            </p>
            <button
              type="button"
              onClick={() => navigate("components/provider-icons")}
              className="inline-flex min-h-9 items-center gap-1 rounded-md text-xs font-normal text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
            >
              40 logos in @kumi/icons
              <ArrowUpRight size={12} weight="light" aria-hidden />
            </button>
          </div>
          <ul
            aria-label="Provider logos shipped in the Kumi icon pack"
            className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 sm:justify-between"
          >
            {PROVIDERS.map((provider) => (
              <li key={provider.label}>
                <span className="flex items-center gap-2 text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground motion-reduce:transition-none">
                  <provider.Icon size={20} weight="light" aria-hidden />
                  <span className="text-sm font-normal">{provider.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
