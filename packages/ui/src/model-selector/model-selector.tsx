import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../select/select"
import { cn } from "@kumi/utils"

interface ModelOption {
  value: string
  label: string
  provider?: string
  detail?: string
}

function ModelSelector({
  models,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select model",
  disabled = false,
  className,
}: {
  models: ModelOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}) {
  const providers = Array.from(
    new Set(models.map((model) => model.provider ?? "Models")),
  )

  return (
    <Select
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={(next) => onValueChange?.(String(next))}
    >
      <SelectTrigger
        data-slot="model-selector"
        aria-label="Model"
        className={cn("w-fit max-w-full min-h-11 transition-[background-color,box-shadow,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-0", className)}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="max-w-[calc(100vw-1.5rem)] overscroll-contain">
        {providers.map((provider) => (
          <SelectGroup key={provider}>
            <SelectLabel>{provider}</SelectLabel>
            {models
              .filter((model) => (model.provider ?? "Models") === provider)
              .map((model) => (
                <SelectItem key={model.value} value={model.value}>
                  {model.label}
                  {model.detail ? (
                    <span className="ml-2 font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {model.detail}
                    </span>
                  ) : null}
                </SelectItem>
              ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  )
}

export { ModelSelector }
export type { ModelOption }
