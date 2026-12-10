export interface PriceRangeValue {
  min: number
  max: number
}

export interface PriceRangeProps {
  id?: string
  label?: string
  minLimit?: number
  maxLimit?: number
  step?: number
  value?: PriceRangeValue
  defaultValue?: PriceRangeValue
  onValueChange?: (range: PriceRangeValue) => void
  currency?: string
  disabled?: boolean
  className?: string
}
