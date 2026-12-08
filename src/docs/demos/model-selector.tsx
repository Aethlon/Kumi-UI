import { ModelSelector } from "@/components/ui/model-selector"

export default function ModelSelectorDemo() {
  return (
    <ModelSelector
      defaultValue="deepseek-flash"
      models={[
        { value: "deepseek-flash", label: "DeepSeek Flash", provider: "DeepSeek", detail: "128K" },
        { value: "deepseek-pro", label: "DeepSeek Pro", provider: "DeepSeek", detail: "128K" },
        { value: "gpt-mini", label: "GPT Mini", provider: "OpenAI", detail: "200K" },
      ]}
    />
  )
}
