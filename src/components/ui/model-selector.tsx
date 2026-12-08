import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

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
  className,
}: {
  models: ModelOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  className?: string
}) {
  const providers = Array.from(
    new Set(models.map((model) => model.provider ?? "Models")),
  )

  return (
    <Select
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(String(next))}
    >
      <SelectTrigger data-slot="model-selector" className={cn("w-fit", className)}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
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
