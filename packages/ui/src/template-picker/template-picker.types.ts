import type * as React from "react"

export interface TemplatePickerTemplate {
  id: string
  title: string
  description?: string
  body: string
  category?: string
}

export interface TemplatePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the picker. */
  label?: string
  /** Controlled selected template id. */
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** Called with the template when "Use template" is pressed. */
  onTemplateSelect?: (template: TemplatePickerTemplate) => void
  templates?: TemplatePickerTemplate[]
  disabled?: boolean
}
