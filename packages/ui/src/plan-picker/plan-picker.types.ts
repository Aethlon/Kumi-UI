export interface PlanPickerPlan {
  value: string
  title: string
  description?: string
  price?: number | string
  period?: string
  features?: string[]
  badge?: string
  disabled?: boolean
}

export interface PlanPickerProps {
  id?: string
  label?: string
  plans: PlanPickerPlan[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  className?: string
}
