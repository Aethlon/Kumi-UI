import { AiFormBuilder } from "@kumi/ui/ai-form-builder"

export function AiFormBuilderExample() {
  return (
    <div className="grid w-full min-w-0 max-w-3xl gap-4">
      <AiFormBuilder
        title="Contact form"
        description="Add fields from the palette, remove rows you do not need, or generate a starting set."
      />
      <AiFormBuilder
        title="Empty builder"
        description="Start blank, then use Generate fields."
        initialFields={[]}
      />
      <AiFormBuilder
        title="Locked preview"
        description="Disabled edge case: palette, generate, and preview controls are inert."
        disabled
        initialFields={[{ kind: "toggle", label: "Notify me of updates" }]}
      />
    </div>
  )
}

export default AiFormBuilderExample
