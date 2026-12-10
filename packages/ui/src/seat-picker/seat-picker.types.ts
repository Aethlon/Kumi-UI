export interface SeatPickerProps {
  id?: string
  label?: string
  pricePerSeat: number
  currency?: string
  minSeats?: number
  maxSeats?: number
  value?: number
  defaultValue?: number
  onValueChange?: (seats: number) => void
  disabled?: boolean
  className?: string
}
