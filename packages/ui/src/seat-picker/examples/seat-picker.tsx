import * as React from "react"

import { SeatPicker } from "../seat-picker"

export default function SeatPickerExample() {
  const [seats, setSeats] = React.useState(3)
  return (
    <div className="grid w-full max-w-sm gap-3">
      <SeatPicker pricePerSeat={12} value={seats} onValueChange={setSeats} />
      <p className="font-dotmatrix text-xs text-muted-foreground">SEATS: {seats} · TOTAL: ${seats * 12}</p>
    </div>
  )
}
